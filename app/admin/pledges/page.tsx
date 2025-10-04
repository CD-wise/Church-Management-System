"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeftIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import toast from "react-hot-toast"

interface Pledge {
  id: string
  name: string
  amount: number
  description: string
  date: string
  payments: Payment[]
  status: "pending" | "partial" | "completed"
}

interface Payment {
  id: string
  amount: number
  date: string
  note?: string
}

export default function PledgesPage() {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const [pledges, setPledges] = useState<Pledge[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [selectedPledge, setSelectedPledge] = useState<Pledge | null>(null)
  const [editingPledge, setEditingPledge] = useState<Pledge | null>(null)
  const [loading, setLoading] = useState(true)

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  })

  const [paymentData, setPaymentData] = useState({
    amount: "",
    note: "",
  })

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push("/admin")
      return
    }
    loadPledges()
  }, [user, isAdmin, router])

  const loadPledges = () => {
    try {
      const savedPledges = localStorage.getItem("church_pledges")
      if (savedPledges) {
        setPledges(JSON.parse(savedPledges))
      }
    } catch (error) {
      console.error("Error loading pledges:", error)
      toast.error("Error loading pledges")
    } finally {
      setLoading(false)
    }
  }

  const savePledges = (updatedPledges: Pledge[]) => {
    try {
      localStorage.setItem("church_pledges", JSON.stringify(updatedPledges))
      setPledges(updatedPledges)
    } catch (error) {
      console.error("Error saving pledges:", error)
      toast.error("Error saving pledges")
    }
  }

  const calculatePledgeStatus = (pledge: Pledge) => {
    const totalPaid = pledge.payments.reduce((sum, payment) => sum + payment.amount, 0)
    const balance = pledge.amount - totalPaid

    if (balance <= 0) return { status: "completed" as const, totalPaid, balance: 0 }
    if (totalPaid > 0) return { status: "partial" as const, totalPaid, balance }
    return { status: "pending" as const, totalPaid, balance }
  }

  const handleAddPledge = () => {
    if (!formData.name || !formData.amount || !formData.description) {
      toast.error("Please fill in all required fields")
      return
    }

    const newPledge: Pledge = {
      id: Date.now().toString(),
      name: formData.name,
      amount: Number.parseFloat(formData.amount),
      description: formData.description,
      date: formData.date,
      payments: [],
      status: "pending",
    }

    const updatedPledges = [...pledges, newPledge]
    savePledges(updatedPledges)

    setFormData({ name: "", amount: "", description: "", date: new Date().toISOString().split("T")[0] })
    setIsAddDialogOpen(false)
    toast.success("Pledge added successfully")
  }

  const handleEditPledge = () => {
    if (!editingPledge || !formData.name || !formData.amount || !formData.description) {
      toast.error("Please fill in all required fields")
      return
    }

    const updatedPledges = pledges.map((pledge) =>
      pledge.id === editingPledge.id
        ? {
            ...pledge,
            name: formData.name,
            amount: Number.parseFloat(formData.amount),
            description: formData.description,
            date: formData.date,
          }
        : pledge,
    )

    savePledges(updatedPledges)
    setEditingPledge(null)
    setFormData({ name: "", amount: "", description: "", date: new Date().toISOString().split("T")[0] })
    toast.success("Pledge updated successfully")
  }

  const handleDeletePledge = (pledgeId: string) => {
    if (confirm("Are you sure you want to delete this pledge?")) {
      const updatedPledges = pledges.filter((pledge) => pledge.id !== pledgeId)
      savePledges(updatedPledges)
      toast.success("Pledge deleted successfully")
    }
  }

  const handleAddPayment = () => {
    if (!selectedPledge || !paymentData.amount) {
      toast.error("Please enter payment amount")
      return
    }

    const paymentAmount = Number.parseFloat(paymentData.amount)
    const { balance } = calculatePledgeStatus(selectedPledge)

    if (paymentAmount > balance) {
      toast.error("Payment amount cannot exceed remaining balance")
      return
    }

    const newPayment: Payment = {
      id: Date.now().toString(),
      amount: paymentAmount,
      date: new Date().toISOString().split("T")[0],
      note: paymentData.note,
    }

    const updatedPledges = pledges.map((pledge) =>
      pledge.id === selectedPledge.id ? { ...pledge, payments: [...pledge.payments, newPayment] } : pledge,
    )

    savePledges(updatedPledges)
    setPaymentData({ amount: "", note: "" })
    setIsPaymentDialogOpen(false)
    setSelectedPledge(null)
    toast.success("Payment recorded successfully")
  }

  const startEdit = (pledge: Pledge) => {
    setEditingPledge(pledge)
    setFormData({
      name: pledge.name,
      amount: pledge.amount.toString(),
      description: pledge.description,
      date: pledge.date,
    })
  }

  const cancelEdit = () => {
    setEditingPledge(null)
    setFormData({ name: "", amount: "", description: "", date: new Date().toISOString().split("T")[0] })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading pledges...</p>
        </div>
      </div>
    )
  }

  const totalPledged = pledges.reduce((sum, pledge) => sum + pledge.amount, 0)
  const totalPaid = pledges.reduce((sum, pledge) => {
    return sum + pledge.payments.reduce((paymentSum, payment) => paymentSum + payment.amount, 0)
  }, 0)
  const totalBalance = totalPledged - totalPaid

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-800">
                <ArrowLeftIcon className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Pledge Management</h1>
                <p className="text-sm text-gray-600">Track member pledges and payments</p>
              </div>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-700">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Add Pledge
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Pledge</DialogTitle>
                  <DialogDescription>Record a new pledge from a church member</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Member Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter member name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="amount">Pledge Amount ($)</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description/Purpose</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="What is this pledge for?"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="date">Pledge Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddPledge} className="bg-red-600 hover:bg-red-700">
                    Add Pledge
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-50">
                <CurrencyDollarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Pledged</p>
                <p className="text-2xl font-semibold text-gray-800">${totalPledged.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-50">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Paid</p>
                <p className="text-2xl font-semibold text-gray-800">${totalPaid.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-yellow-50">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Balance Owing</p>
                <p className="text-2xl font-semibold text-gray-800">${totalBalance.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pledges Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">All Pledges</h3>
          </div>

          {pledges.length === 0 ? (
            <div className="text-center py-12">
              <CurrencyDollarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No pledges recorded yet</p>
              <Button onClick={() => setIsAddDialogOpen(true)} className="bg-red-600 hover:bg-red-700">
                Add First Pledge
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Member
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Paid
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Balance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pledges.map((pledge) => {
                    const { status, totalPaid, balance } = calculatePledgeStatus(pledge)
                    return (
                      <tr key={pledge.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{pledge.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate" title={pledge.description}>
                            {pledge.description}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${pledge.amount.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                          ${totalPaid.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-medium">
                          ${balance.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              status === "completed"
                                ? "bg-green-100 text-green-800"
                                : status === "partial"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {status === "completed" ? "Completed" : status === "partial" ? "Partial" : "Pending"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(pledge.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          {balance > 0 && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedPledge(pledge)
                                setIsPaymentDialogOpen(true)
                              }}
                              className="text-green-600 hover:text-green-700"
                            >
                              Add Payment
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => startEdit(pledge)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeletePledge(pledge.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription>Record a payment for {selectedPledge?.name}'s pledge</DialogDescription>
          </DialogHeader>
          {selectedPledge && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  Pledge Amount: <span className="font-medium">${selectedPledge.amount.toFixed(2)}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Remaining Balance:{" "}
                  <span className="font-medium text-red-600">
                    ${calculatePledgeStatus(selectedPledge).balance.toFixed(2)}
                  </span>
                </p>
              </div>
              <div>
                <Label htmlFor="paymentAmount">Payment Amount ($)</Label>
                <Input
                  id="paymentAmount"
                  type="number"
                  step="0.01"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                  placeholder="0.00"
                  max={calculatePledgeStatus(selectedPledge).balance}
                />
              </div>
              <div>
                <Label htmlFor="paymentNote">Note (Optional)</Label>
                <Textarea
                  id="paymentNote"
                  value={paymentData.note}
                  onChange={(e) => setPaymentData({ ...paymentData, note: e.target.value })}
                  placeholder="Payment method, reference, etc."
                  rows={2}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddPayment} className="bg-green-600 hover:bg-green-700">
              Record Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editingPledge} onOpenChange={(open) => !open && cancelEdit()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Pledge</DialogTitle>
            <DialogDescription>Update pledge information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="editName">Member Name</Label>
              <Input
                id="editName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter member name"
              />
            </div>
            <div>
              <Label htmlFor="editAmount">Pledge Amount ($)</Label>
              <Input
                id="editAmount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div>
              <Label htmlFor="editDescription">Description/Purpose</Label>
              <Textarea
                id="editDescription"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="What is this pledge for?"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="editDate">Pledge Date</Label>
              <Input
                id="editDate"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={cancelEdit}>
              Cancel
            </Button>
            <Button onClick={handleEditPledge} className="bg-red-600 hover:bg-red-700">
              Update Pledge
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

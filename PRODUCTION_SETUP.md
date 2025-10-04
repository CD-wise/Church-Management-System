# Production Admin Setup Guide

## 🚀 Creating Admin User for Production

### Method 1: Supabase Dashboard (Recommended)

1. **Go to Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project

2. **Create User Account**
   - Navigate to: `Authentication` → `Users`
   - Click `Add User`
   - Fill in:
     - Email: `benjaminabakah@gmail.com`
     - Password: `admin123` (or your secure password)
   - Click `Create User`

3. **Add User to Admins Table**
   - Go to `SQL Editor`
   - Run this query:
   \`\`\`sql
   INSERT INTO admins (user_id, email) 
   SELECT id, 'benjaminabakah@gmail.com' 
   FROM auth.users 
   WHERE email = 'benjaminabakah@gmail.com';
   \`\`\`

4. **Verify Setup**
   - Run verification query:
   \`\`\`sql
   SELECT u.email, a.created_at 
   FROM auth.users u
   INNER JOIN admins a ON u.id = a.user_id
   WHERE u.email = 'benjaminabakah@gmail.com';
   \`\`\`

5. **Test Login**
   - Go to your website `/admin`
   - Login with the credentials
   - Access should work immediately

### Method 2: Setup Page (Development Only)

1. Visit `/admin/setup` on your website
2. Use the automated setup tools
3. **Note**: Only recommended for development/testing

## 🔒 Security Considerations

### Production Best Practices:
- ✅ Use Supabase Dashboard for user creation
- ✅ Use strong passwords
- ✅ Enable 2FA on Supabase account
- ✅ Regularly rotate admin passwords
- ✅ Monitor admin access logs

### Avoid in Production:
- ❌ Using signup forms for admin creation
- ❌ Hardcoded passwords in code
- ❌ Public admin registration endpoints

## 🛠 Environment Setup

### Required Environment Variables:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### Database Tables Required:
- `admins` table (created by running `scripts/create-tables.sql`)
- Proper RLS policies enabled

## 🧪 Testing the Setup

1. **Login Test**
   \`\`\`
   URL: /admin
   Email: benjaminabakah@gmail.com
   Password: admin123
   \`\`\`

2. **Dashboard Access**
   \`\`\`
   URL: /admin/dashboard
   Should redirect if not logged in
   Should show dashboard if admin
   \`\`\`

3. **Gallery Management**
   \`\`\`
   URL: /admin/gallery
   Should allow image uploads
   Should show existing images
   \`\`\`

## 🚨 Troubleshooting

### "Invalid login credentials" error:
- User doesn't exist in auth.users
- Password is incorrect
- User exists but not in admins table

### "Access denied" error:
- User exists in auth.users
- User NOT in admins table
- Run the INSERT query from step 3

### "Database connection" error:
- Check environment variables
- Verify Supabase project is active
- Check RLS policies

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Verify all environment variables
3. Test database connection in Supabase dashboard
4. Review RLS policies in Supabase

---

**Last Updated**: January 2025
**Version**: Production v1.0

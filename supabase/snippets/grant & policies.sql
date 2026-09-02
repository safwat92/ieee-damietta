-- 1. منح كافة الصلاحيات الأدوار الأساسية
GRANT ALL ON TABLE public."contest-teams" TO anon, authenticated, postgres, service_role;

-- 2. تفعيل نظام Row Level Security على الجدول
ALTER TABLE public."contest-teams" ENABLE ROW LEVEL SECURITY;

-- 3. إنشاء سياسة تسمح لأي شخص بالـ INSERT
CREATE POLICY "Enable insert for everyone" 
ON public."contest-teams" 
FOR INSERT 
TO public 
WITH CHECK (true);

-- 4. إنشاء سياسة تسمح فقط للـ Admin بالقراءة SELECT
CREATE POLICY "Enable select for admin only" 
ON public."contest-teams" 
FOR SELECT 
TO public 
USING (is_admin());
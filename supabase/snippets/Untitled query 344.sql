-- 1. حذف السياسات القديمة
DROP POLICY IF EXISTS "Public Read Access for profile_images" ON storage.objects;
DROP POLICY IF EXISTS "Users can insert their own profile image" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own profile image" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own profile image" ON storage.objects;

-- 2. سياسة القراءة
CREATE POLICY "Public Read Access for profile_images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'profile_images');

-- 3. سياسة الرفع (تسمح بالرفع إذا كان المسار يبدأ بـ profile_images/USER_ID)
CREATE POLICY "Users can insert their own profile image"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'profile_images' 
  AND name LIKE ('profile_images/' || auth.uid()::text || '-%')
);

-- 4. سياسة التحديث
CREATE POLICY "Users can update their own profile image"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'profile_images' 
  AND name LIKE ('profile_images/' || auth.uid()::text || '-%')
);

-- 5. سياسة الحذف
CREATE POLICY "Users can delete their own profile image"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'profile_images' 
  AND name LIKE ('profile_images/' || auth.uid()::text || '-%')
);
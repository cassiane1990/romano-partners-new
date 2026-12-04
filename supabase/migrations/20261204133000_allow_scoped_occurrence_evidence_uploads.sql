-- Allow field staff to upload and view evidence attached to an occurrence they created
-- or are assigned to. Keep the existing company, property, and user-folder scope.
CREATE POLICY property_media_occurrence_insert
ON public.property_media
FOR INSERT
TO authenticated
WITH CHECK (
  company_id = private.current_company_id()
  AND uploaded_by = auth.uid()
  AND occurrence_id IS NOT NULL
  AND property_id IS NOT NULL
  AND service_id IS NOT NULL
  AND private.current_role() IN ('employee', 'maintenance_technician')
  AND EXISTS (
    SELECT 1
    FROM public.occurrences o
    WHERE o.id = property_media.occurrence_id
      AND o.company_id = private.current_company_id()
      AND o.property_id = property_media.property_id
      AND o.service_id = property_media.service_id
      AND (o.created_by = auth.uid() OR o.assigned_employee_id = auth.uid())
  )
);
CREATE POLICY property_media_occurrence_select
ON public.property_media
FOR SELECT
TO authenticated
USING (
  company_id = private.current_company_id()
  AND occurrence_id IS NOT NULL
  AND private.current_role() IN ('employee', 'maintenance_technician')
  AND EXISTS (
    SELECT 1
    FROM public.occurrences o
    WHERE o.id = property_media.occurrence_id
      AND o.company_id = private.current_company_id()
      AND o.property_id = property_media.property_id
      AND o.service_id = property_media.service_id
      AND (
        o.created_by = auth.uid()
        OR o.assigned_employee_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM public.services s
          WHERE s.id = o.service_id
            AND s.company_id = private.current_company_id()
            AND s.assigned_employee_id = auth.uid()
        )
      )
  )
);
CREATE POLICY property_media_occurrence_storage_insert
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'property-media'
  AND (storage.foldername(name))[1] = private.current_company_id()::text
  AND (storage.foldername(name))[3] = auth.uid()::text
  AND (storage.foldername(name))[4] IS NOT NULL
  AND private.current_role() IN ('employee', 'maintenance_technician')
  AND EXISTS (
    SELECT 1
    FROM public.occurrences o
    WHERE o.id = ((storage.foldername(name))[4])::uuid
      AND o.company_id = private.current_company_id()
      AND o.property_id = ((storage.foldername(name))[2])::uuid
      AND (o.created_by = auth.uid() OR o.assigned_employee_id = auth.uid())
  )
);
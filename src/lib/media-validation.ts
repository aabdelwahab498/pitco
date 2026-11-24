export function validateMediaFile(file:{size:number;type:string}):string|null {
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))return 'الصور المسموحة: JPG أو PNG أو WebP';
 if(file.size>10*1024*1024)return 'أقصى حجم للصورة 10 ميجابايت';
 return null;
}

import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  // Agar request body FormData hai (Image upload ke liye)
  if (req.body instanceof FormData) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: token ? `Bearer ${token}` : ''
      }
      // Yahan Content-Type set NAHI kiya hai, isse browser khud boundary banayega
    });
    return next(authReq);
  }

  // Normal JSON requests (Login, List etc.) ke liye
  const authReq = req.clone({
    setHeaders: {
      Authorization: token ? `Bearer ${token}` : '',
      'Content-Type': 'application/json'
    }
  });

  return next(authReq);
};
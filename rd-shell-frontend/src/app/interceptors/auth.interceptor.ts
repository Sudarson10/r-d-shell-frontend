import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from '../services/token.service';

const API_URL =
  'https://w6vngchtpb.execute-api.ap-south-1.amazonaws.com';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const tokenService = inject(TokenService);

  const token = tokenService.getToken();

  const isOurApi = req.url.startsWith(API_URL + '/');

  const isLoginRequest = req.url === API_URL + '/auth/login';

  if (token && isOurApi && !isLoginRequest) {

    const authRequest = req.clone({

      setHeaders: {
        Authorization: `Bearer ${token}`
      }

    });

    return next(authRequest);

  }

  return next(req);

};
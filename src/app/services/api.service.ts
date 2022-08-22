import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { LoadingController } from '@ionic/angular';
import { environment } from '../../environments/environment';

const httpOptions = {
  headers: new HttpHeaders().set(
    'Content-Type',
    'application/x-www-form-urlencoded'
  )
};



@Injectable( {
  providedIn: 'root'
} )
export class ApiService {
  private baseUrl = environment.url;

  constructor(
    private http: HttpClient,
    public loadingCtrl: LoadingController
  ) { }

   /***:- post api data -:***/
  async postApiData( apiUrl: any, data: any, loader= false ) {
    const loading = await this.loadingCtrl.create({
  spinner: 'circles',
  cssClass: 'loading-class'});

    if ( loader === true ) {
      await loading.present();
    }

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.baseUrl + apiUrl, this.formatData( data ), httpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader === true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader === true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }


  /***:- post api data -:***/
  async authApiPostData( apiurl, data: any, loader= false ) {

    const loading = await this.loadingCtrl.create({
  spinner: 'circles',
  cssClass: 'loading-class'});

    if ( loader === true ) {
      await loading.present();
    }
    const token = localStorage.getItem( 'access_token' );
    const authHttpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      ).set(
        'Content-Type',
        'application/x-www-form-urlencoded'
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.baseUrl + apiurl, this.formatData( data ), authHttpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader === true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader === true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }
  /***:- post api data -:***/
  async authApiPostFile( apiurl, data, loader= false ) {

    const loading = await this.loadingCtrl.create();

    if ( loader === true ) {
      await loading.present();
    }
    const token = localStorage.getItem( 'token' );
    const authHttpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.baseUrl + apiurl, data, authHttpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader === true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader === true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }


  /***:- post api data -:***/
  async authApiGetData( apiUrl: string, loader= false ) {
    const loading = await this.loadingCtrl.create({
  spinner: 'circles',
  cssClass: 'loading-class'});

    if ( loader === true ) {
      await loading.present();
    }

    const token = localStorage.getItem( 'access_token' );
    const getAuthhttpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      ).set(
        'Content-Type',
        'application/x-www-form-urlencoded'
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http.get<any>( this.baseUrl + apiUrl, getAuthhttpOptions ).subscribe(
        async res => {
          resolve( res );
          if ( loader === true ) {
            await loading.dismiss();
          }
        },
        async err => {
          reject( err );
          if ( loader === true ) {
            await loading.dismiss();
          }
        }
      );
    } );
  }

  /***:- post api data -:***/
  async getApiData( apiUrl: string, loader= false ) {
    const loading = await this.loadingCtrl.create({
  spinner: 'circles',
  cssClass: 'loading-class'});

    if ( loader === true ) {
      await loading.present();
    }

    return new Promise( ( resolve, reject ) => {
      this.http.get<any>( this.baseUrl + apiUrl, httpOptions ).subscribe(
        async res => {
          resolve( res );
          if ( loader === true ) {
            await loading.dismiss();
          }
        },
        async err => {
          reject( err );
          if ( loader === true ) {
            await loading.dismiss();
          }
        }
      );
    } );
  }

  getApiData1( apiUrl: string, loader= false ): Observable<any> {
    return this.http.get<any>( this.baseUrl + apiUrl, httpOptions ).pipe(
      tap( heroes => console.log( 'fetched products' ) ),
      catchError( this.handleError( 'getProducts', [] ) )
    );
  }

  private handleError<T>( operation= 'operation', result?: T ) {
    return ( error: any ): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      console.error( error ); // log to console instead

      // Let the app keep running by returning an empty result.
      return of( result as T );
    };
  }



  private formatData( data ) {
    let returnData = '';
    let count = 0;
    // tslint:disable-next-line: forin
    for ( const i in data ) {
      if ( count === 0 ) {
        returnData += i + '=' + data[i];
      } else {
        returnData += '&' + i + '=' + data[i];
      }
      count = count + 1;
    }
    return returnData;
  }
}

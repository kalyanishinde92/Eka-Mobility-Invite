// import { Injectable } from '@angular/core';
// import { HttpClient } from '@microsoft/signalr';


// @Injectable({
//   providedIn: 'root'
// })
// export class ImageService {
// //   fetchImageAsBase64(url: string): Promise<string> {
// //     return fetch(url)
// //       .then(response => response.blob()) // Get the image as a Blob
// //       .then(blob => {
// //         return new Promise((resolve, reject) => {
// //           const reader = new FileReader();
// //           reader.onloadend = () => resolve(reader.result as string); // Base64 string
// //           reader.onerror = error => reject(error);
// //           reader.readAsDataURL(blob); // Convert Blob to Base64
// //         });
// //       });
// //   }
// // fetchImageAsBase64(url: string): Promise<string> {
// //     return fetch(url)
// //       .then(response => {
// //         if (!response.ok) {
// //           throw new Error(`HTTP error! Status: ${response.status}`);
// //         }
// //         return response.blob();
// //       })
// //       .then(blob => {
// //         return new Promise<string>((resolve, reject) => { // Explicitly typing the Promise
// //           const reader = new FileReader();
// //           reader.onloadend = () => resolve(reader.result as string); // Cast result as string
// //           reader.onerror = error => reject(error);
// //           reader.readAsDataURL(blob); // Convert Blob to Base64
// //         });
// //       })
// //       .catch(error => {
// //         console.error('Error fetching image:', error);
// //         throw error;
// //       });
// //   }

// constructor(private http: HttpClient){

// }

//  // Fetch image and return as a Base64 string
 
//   // Fetch image and return as a Base64 string
//   // Fetch image and return as a Base64 string
//  // Fetch image and return as a Base64 string
//  async fetchImageAsBase64(url: string): Promise<string> {
//     try {
//       const response = await this.http.get(url, { responseType: 'blob' }).toPromise();
//       const blob = response as Blob;
      
//       const reader = new FileReader();
//       const base64 = await new Promise<string>((resolve, reject) => {
//         reader.onloadend = () => resolve(reader.result as string);  // Convert Blob to Base64 string
//         reader.onerror = (error) => reject(error);
//         reader.readAsDataURL(blob);  // Convert Blob to Base64
//       });
  
//       return base64;
//     } catch (error) {
//       throw new Error('Error fetching or converting image: ' + error);
//     }
//   }
  
// //  // Fetch image as a Blob
// //  fetchImage(url: string): Observable<Blob> {
// //     return this.http.get(url, { responseType: 'blob' });
// //   }

// }
import { Injectable, signal } from '@angular/core';
import { Item } from '../interfaces/item.interfaces';

const imageUrls: Item[] = [
  { title: "Image 1", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg" },
  { title: "Image 2", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg" },
  { title: "Image 3", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg" },
  { title: "Image 4", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg" },
  { title: "Image 5", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg" },
  { title: "Image 6", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg" },
  { title: "Image 7", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg" },
  { title: "Image 8", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg" },
  { title: "Image 9", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg" },
  { title: "Image 10", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg" },
  { title: "Image 11", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg" },
  { title: "Image 12", url: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg" }
];

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  items = signal<Item[]>(imageUrls);
}

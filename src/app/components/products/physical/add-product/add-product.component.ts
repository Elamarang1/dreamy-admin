import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormArray, FormGroup } from '@angular/forms';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss']
})
export class AddProductComponent implements OnInit {
  public productForm: UntypedFormGroup;
  public Editor = ClassicEditor;
  public counter: number = 1;
  productIdToUpdate: string | null = null;
  public url = [{
    img: "assets/images/user.png",
  },
  {
    img: "assets/images/user.png",
  },
  {
    img: "assets/images/user.png",
  },
  {
    img: "assets/images/user.png",
  },
  {
    img: "assets/images/user.png",
  }
  ]

  typeArray = [
    { key: 'Homemade Products', value: 'Homemade Products' },
    { key: 'Fashion', value: 'fashion' },
    { key: 'Shoes', value: 'shoes' },
    { key: 'Bags', value: 'bags' },
    { key: 'Watch', value: 'watch' },
    { key: 'Flower', value: 'flower' },
    { key: 'Pets', value: 'pets' },
    { key: 'Electronics', value: 'electronics' },
    { key: 'Vegetables', value: 'vegetables' },
    { key: 'Furniture', value: 'furniture' },
    { key: 'Beauty', value: 'beauty' },
    { key: 'Tools', value: 'tools' },
    { key: 'Gym', value: 'gym' },
    { key: 'Marijuana', value: 'marijuana' },
  ];

  brandArray = [
    { key: 'Dreamy Craft', value: 'Dreamy Craft' },
    { key: 'Nike', value: 'nike' },
    {key:'Iphone', value: 'iphone'},
    { key: 'samsung', value: 'samsung' },
    { key: 'Zara', value: 'zara' },
    { key: 'Denim', value: 'denim' },
    { key: 'Madame', value: 'madame' },
    { key: 'Biba', value: 'biba' },
    { key: 'Max', value: 'max' },
  ];

    collectionArray = [
      { key: 'New products', value: 'new products' },
      { key: 'Best sellers', value: 'best sellers' },
      { key: 'Featured products', value: 'featured products' },
      { key: 'On sale', value: 'on sale' },
      { key: 'New arrival', value: 'new arrival' },
      { key: 'Trending product', value: 'trending product' },
    ];


config = {
  displayKey: 'key',          // ✅ text shown in dropdown
  search: true,
  height: 'auto',
  placeholder: 'Select Collections',
  limitTo: 0,
  moreText: 'more',
  noResultsFound: 'No results found!',
  searchPlaceholder: 'Search',
  searchOnKey: 'key',         // ✅ search by visible text
  clearOnSelection: false
};


  categoryArray = [
    { key: 'Homemade Products', value: 'Homemade Products' },
    { key: 'Fashion', value: 'Women' },
    { key: 'Shoes', value: 'shoes' },
    { key: 'Bags', value: 'bags' },
    { key: 'Watch', value: 'watch' },
    { key: 'Flower', value: 'flower' },
    { key: 'Pets', value: 'pets' },
    { key: 'Electronics', value: 'electronics' },
    { key: 'Vegetables', value: 'vegetables' },
    { key: 'Furniture', value: 'furniture' },
    { key: 'Beauty', value: 'beauty' },
    { key: 'Tools', value: 'tools' },
    { key: 'Gym', value: 'gym' },
    { key: 'Marijuana', value: 'marijuana' },
  ];
skuOptions: string[] = ['SKU-001', 'SKU-002', 'SKU-003', 'SKU-004'];
  options: string[] = ['s', 'm', 'l', 'xl', 'xxl'];
  colors: string[] = ['yellow', 'white', 'pink', 'olive', 'navy', 'red'];
sizeOptions: string[] = ['XS', 'S', 'M', 'L', 'XL'];
colorOptions: string[] = ['Red', 'Blue', 'Green', 'Black', 'White', 'Yellow', 'Pink'];

  constructor(private fb: UntypedFormBuilder, private productService: ProductService, private route : ActivatedRoute, private router : Router ) {



        this.productForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      type: ['', Validators.required],
      brand: ['', Validators.required],
      collection: [[], Validators.required], // ✅ Key is 'collection'
      category: ['', Validators.required],
      price: ['', Validators.required],
      discount: ['', Validators.required],
      stock: [1, Validators.required],
      newProduct: [false, Validators.requiredTrue],
      'images Details': this.fb.array([], Validators.required),
        length: [],
  breadth: [],
  height: [],
  weight: []
    });


    this.productForm.get('')


    this.route.paramMap.subscribe((res:any) => {
      res.id

  this.route.paramMap.subscribe(params => {
    this.productIdToUpdate = params.get('id');

    if (this.productIdToUpdate) {
      // 🔄 UPDATE MODE
      this.patchValue(this.productIdToUpdate);
    } else {
      // 🆕 CREATE MODE
      this.addImage();
    }
  });

    })

  }


patchValue(id: any) {
  this.productService.getProductById(id).subscribe((res: any) => {
    console.log(res);

    // Patch simple fields
    this.productForm.patchValue({
      title: res.title,
      description: res.description,
      type: res.type,
      brand: res.brand,
      category: res.category,
      price: res.price,
      discount: res.discount,
      stock: res.stock,
      newProduct: res.new,
      length: res.dimensions?.length,
      breadth: res.dimensions?.breadth,
      height: res.dimensions?.height,
      weight: res.dimensions?.weight
    });

        // Map API collection → dropdown options
    const patchedCollection = this.collectionArray.filter(opt =>
      res.collection.includes(opt.value)
    );

    this.productForm.patchValue({
      collection: patchedCollection
    });

    // Clear existing images
    this.imageDetails.clear();

    // Patch images + variants
    res.images.forEach((img: any) => {
      const imageGroup = this.fb.group({
        alt: [img.alt, Validators.required],
        src: [img.src, Validators.required],
        'variant Details': this.fb.array([])
      });

      // Find variants related to this image
      const relatedVariants = res.variants.filter(
        (v: any) => v.image_id === img.image_id
      );

      relatedVariants.forEach((variant: any) => {
        (imageGroup.get('variant Details') as FormArray).push(
          this.fb.group({
            sku: [variant.sku, Validators.required],
            size: [variant.size, Validators.required],
            color: [variant.color, Validators.required]
          })
        );
      });

      this.imageDetails.push(imageGroup);
    });
  });
}


  get imageDetails(): FormArray {
    return this.productForm.get('images Details') as FormArray;
  }

  newImage(): FormGroup {
    return this.fb.group({
      alt: ['image not found.', Validators.required],
      src: ['', Validators.required], // base64 string
      'variant Details': this.fb.array(
        [this.newVariant()],
        Validators.required
      ),
    });
  }

  newVariant(): FormGroup {
    return this.fb.group({
      sku: ['', Validators.required],
      size: ['0', Validators.required],
      color: ['', Validators.required],
    });
  }


    addImage() {
    this.imageDetails.push(this.newImage());
  }

  removeImage(index: number) {
    this.imageDetails.removeAt(index);
  }

  getVariants(imageIndex: number): FormArray {
    return this.imageDetails.at(imageIndex).get('variant Details') as FormArray;
  }

  addVariant(imageIndex: number) {
    this.getVariants(imageIndex).push(this.newVariant());
  }

  removeVariant(imageIndex: number, variantIndex: number) {
    this.getVariants(imageIndex).removeAt(variantIndex);
  }


    async onFileChange(event: any, imageIndex: number) {
    const file = event.target.files[0];
    if (file) {
      const base64 = await this.convertToBase64(file);
      const group = this.imageDetails.at(imageIndex);
      group.patchValue({ src: base64, preview: base64 });
    }
  }

  convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }


increment() {
  const stockCtrl = this.productForm.get('stock');
  const current = stockCtrl?.value || 0;
  stockCtrl?.setValue(current + 1);
}


decrement() {
  const stockCtrl = this.productForm.get('stock');
  const current = stockCtrl?.value || 0;

  if (current > 0) {
    stockCtrl?.setValue(current - 1);
  }
}


  //FileUpload
  readUrl(event: any, i) {
    if (event.target.files.length === 0)
      return;
    //Image upload validation
    var mimeType = event.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }
    // Image upload
    var reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (_event) => {
      this.url[i].img = reader.result.toString();
    }
  }

selectionChanged(data: any) {
  console.log('Selected items:', data);

  // Update FormControl value
  this.productForm.get('collection')?.setValue(data.value);
}


  ngOnInit() {
  }


  
submit() {
  if (this.productForm.invalid) {
    console.warn('⚠️ Form Invalid');
    return;
  }

  const formData = JSON.parse(JSON.stringify(this.productForm.value));

  // Normalize images
  formData['images Details'].forEach((img: any) => {
    delete img.preview;

    if (img.src?.startsWith('http://localhost:3000/')) {
      img.src = img.src.replace('http://localhost:3000/', '');
    }
  });

  // Dropdown → API
  formData.collection = formData.collection.map((c: any) => c.value);

  // Extra fields
  formData.sale = true;
  formData.tags = ['s', 'm', 'pink', 'blue', 'biba'];

  if (this.productIdToUpdate) {
    // 🔄 UPDATE
    this.productService.updateProduct(this.productIdToUpdate, formData).subscribe({
      next: () => {
        alert('✅ Product updated');
          this.router.navigate(['products/physical/product-list']);
      },
      error: () => alert('❌ Update failed')
    });
  } else {
    // 🆕 CREATE
    this.productService.createProduct(formData).subscribe({
      next: () => {
        alert('✅ Product created');
        this.productForm.reset();
        this.imageDetails.clear();
        this.addImage();
      },
      error: () => alert('❌ Create failed')
    });
  }
}



}

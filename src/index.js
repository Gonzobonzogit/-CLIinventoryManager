
const { getAllProducts, addSupplier, getAllSuppliers, addProduct, getLowStock, refillProducts, recordSale, updateProduct, removeProduct } = require('./queries');


const { showMainMenu, promptNewSupplier, promptNewProduct, promptSelectProduct, promptUpdateFields, promptUpdateProductValues, promptRefillProduct, promptRecordSale, promptConfirmDelete } = require('./ui');

const mainMenu = async()=>{  

        try{
            while(true){
            const choice = await showMainMenu();
            switch(choice){
                case 'add_supplier':{
                    const supplierData = await promptNewSupplier();

                    const newSupplier = await addSupplier(
                        supplierData.name,
                        supplierData.email,
                        supplierData.phone
                    );
                    console.log(`Supplier ${newSupplier.name} successfully added.`);
                    break;
                }

                case 'add_product':{
                    const suppliers = await getAllSuppliers();
                    const productData = await promptNewProduct(suppliers);
                    const newProduct = await addProduct(
                        productData.name,
                        productData.price,
                        productData.category,
                        productData.quantity,
                        productData.supplierId
                    );
                console.log(`Product ${newProduct.name} was added to the inventory`);
                break;
                }
                case 'view_product':{
                    const allProducts = await getAllProducts();
                    console.log('📋 All Products:');
                    allProducts.forEach(product => {
                        console.log(`${product.name}, - $${product.price}, - ${product.category} - Qty:${product.quantity}, Supplier:${product.supplier_name}`);
                    });
                break;
                }
                case 'view_suppliers':{
                    const suppliers = await getAllSuppliers();
                    console.log(`📋 All Suppliers:`);
                    suppliers.forEach(supplier =>{
                        console.log(`-${supplier.name} - ${supplier.email} - ${supplier.phone}`);
                    });
                break;
                }
                case 'update_product':{
                    const products = await getAllProducts();
                    const productId = await promptSelectProduct(products);
                    
                    const { fields, navigation:fieldNav } = await promptUpdateFields();
                    
                    //Check navigation from the field selection
                    if(fieldNav === 'back'){
                        console.log('Returnig to main menu...\n');
                        continue;
                    } else if(fieldNav === 'exit'){
                        console.log('Thank you for using the Invetory Management system, Goodbye!');
                        process.exit(0);
                    }
                    
                    //In case of no selections made
                    if(fields.length === 0 ){
                     console.log("No fields selected, returning to main menu...\n");
                     continue;
                    }

                    //Get updated values for selections
                    const suppliers = await getAllSuppliers();
                    const updateValues = await promptUpdateProductValues(fields,suppliers);

                    //Handles navigation from value inputs
                    if(updateValues.navigation === 'back_fields'){
                        continue; //Loop back to field selection
                    } else if(updateValues.navigation === 'back'){
                        console.log('Returning to main menu...\n');
                    } else if(updateValues.navigation === 'exit'){
                        console.log('Thank you for using the Inventory Management System. Goodbye!');
                        process.exit(0);

                    }

                    //Prep updated objects
                    const updates = {};
                    if(fields.includes('price')) updates.price = updateValues.price;
                    if(fields.includes('category')) updates.category = updateValues.category;
                    if(fields.includes('supplier')) updates.supplierId = updateValues.supplierId;
                    if(fields.includes('quantity')) updates.quantity = updateValues.quantity;

                    try{
                        const updateListing = await updateProduct(productId, updates);
                        console.log(`The listing for ${updateListing.name} was updated successfully\n`);
                    } catch(error){
                        console.error(`Error updating product:`, error.message);
                    }
                    break;
                }


                case 'refill_product':{
                    const products = await getAllProducts();
                    const restockItem = await promptSelectProduct(products);
                    const restockingData = await promptRefillProduct(restockItem.name);
                    await refillProducts(
                        restockItem.id,
                        restockingData
                    );

                    console.log(`The product ${restockItem.name} was successfully replenished`);
                     break;
                }

                case 'record_sale':{
                    const products = await getAllProducts();
                    const productSold = await promptSelectProduct(products);
                    const selectedProduct = products.find(p => p.id === productSold);
                    const saleData = await promptRecordSale(selectedProduct.name, selectedProduct.quantity);
                    await recordSale(productSold, saleData);
                    console.log(`A sale has been recorded for ${selectedProduct.name}`);
                }

                case 'view_low_stock':{
                    const stockLeft = await getLowStock();
                    console.log(`⚠️  Low Stock Products:`);
                    stockLeft.forEach(product=>{
                        console.log(`${product.name}-Qty:${product.quantity}`);
                    });
                    break;
                }
                case 'delete_product':{
                    const products = await getAllProducts();
                    const deletionSelection = await promptSelectProduct(products);
                    const confirmedChoice = await promptConfirmDelete(deletionSelection.name);
                    if(confirmedChoice){
                        await removeProduct(deletionSelection.id);
                        console.log(`You have deleted ${deletionSelection.name} from the inventory.`);
                    }
                    break;
                }
                    case 'exit':{
                        console.log('Goodbye');
                        return;
                    }
                    
                    default:{
                        console.log('Invalid selection, Please choose from listed options');
                    }
            }              
            }     
    } catch(error){
        console.error('An error has occured:', error);
    }
}

mainMenu();

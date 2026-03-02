const inquirer = require('inquirer');

//Main TUI
const showMainMenu = async()=> {
    const { choice } = await inquirer.prompt([
        {
            type:'list',
            name: 'choice',
            message: 'What would you Like to check?',
            choices: [
                { name:'Check low stock', value:'get_low_stock' },
                { name:'View all suppliers', value:'view_suppliers'},
                { name:'Add a new supplier', value:'add_supplier' },
                { name:'Add a new product', value:'add_product'},
                { name:'View all products listed', value:'view_product' },
                { name:'Restock low supplies', value:'refill_product' },
                { name:'Update product information', value:'update_product' },
                { name:'Remove a product from list', value:'delete_product' },
                { name:'Record a product sale', value:'record_sale'},
                new inquirer.separator(),
                { name:'Exit', value:'exit' }
            ]
        }
    ]);
    return choice;
};



//Add a supplier
const promptNewSupplier = async() => {
    return inquirer.prompt([
        {
            type:'input',
            name:'name',
            message:'Supplier name',
            validate: input => input.trim() ? true : 'Name Is Required'
        },
        {
            type:'input',
            name:'email',
            message: "Suppliers Email Address",
            default:''
        },
        {
            type:'input',
            name:'phone',
            message:'Phone(optional)',
            default:''
        },
        {
             type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }
    ]);
}

//New Product prompt
const promptNewProduct = async(suppliers)=>{
    return inquirer.prompt([
        {
            type:'input',
            name:'name',
            message:'Product name',
            validate: input=>input.trim() ? true: 'Name is required'
        },
        {
            type:'input',
            name:'category',
            message:'Category type',
            validate: input=> input.trim() ? true:'Category type is required'
        },
        {
            type:'number',
            name:'price',
            message:`Price ($):`,
            validate:input => input >=0 ? true:'Price cannot be 0',
            filter:input => parseFloat(input)
        },
        {
            type:'number',
            name:'quantity',
            message:'Starting quantity:',
            default:0,
            validate:input=>input>=0?true:'Quantity can not be zero',
            filter:input=>parseInt(input)
        },
        {
            type:'list',
            name:'supplierId',
            message:'Select Supplier',
            choices:suppliers.map(s=>({
                name:s.name,
                value:s.id
            }))
        },
        {
             type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }

    ]);
}


//Select a product
const promptSelectProduct= async(products, message = 'Select a Product')=>{
    const{ productId } = await inquirer.prompt([
        {
            type:'list',
            name:'productId',
            message: message, 
            choices:products.map(p=>({
                name:`${p.name}(Qty:${p.quantity})`,
                value:p.id
            }))
        },
        {
           type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]  
        }
    ]);
    return productId;
}

//Restock Prompt
const promptRefillProduct = async(productName)=>{
    const { amount } = await inquirer.prompt([
        {
            type:'number',
            name:'amount',
            message:`How many units of ${productName} to restock?`,
            validate:input=>input>0?true:'Amount must be greater than zero',
            filter:input=>parseInt(input)
        },
        {
            type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }
    ]);
    return amount;
}


//Record a Sale
const promptRecordSale = async(productName, maxQuantity)=>{
    const { amount } = await inquirer.prompt([
        {
            type:'number',
            name:'amount',
            message:`How many units of ${productName} was sold?(Available:${maxQuantity})`,
            validate: input=>{
                if(input<=0) return 'Amount must be greater than zero';
                if(input>maxQuantity) return `Cannot sell more than ${maxQuantity} units`;
                return true;
            },
            filter:input=>parseInt(input)
        },
        {
             type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }
    ]);
    return amount;
}


//Update Product information
const promptUpdateFields = async() => {
    const{ fields } = await inquirer.prompt([
        {
            type:'checkbox',
            name:'fields',
            message:'Which item to update?',
            choices:[
                { name:'Price', value:'price', checked: false },
                { name:'Category', value:'category', checked: false },
                { name:'Supplier', value:'supplier', checked: false }
            ]
        },
        {
             type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }
    ]);
    return{ fields, navigation };
}

const promptUpdateProductValues = async(fields, suppliers) =>{
    const prompts = [];
    if(fields.includes('price')){
        prompts.push({
            type:'number',
            name:'price',
            message:`Updated Price is ($): `,
            validate:input => input >= 0 ? true:'Price cannot be less than zero'
        });
    }
    if(fields.includes('category')){
        prompts.push({
            type:'input',
            name:'category',
            message:'New Category:',
            validate: input => input.trim() ? true:'Category must be assigned'
        });
    }
    if(fields.includes('supplier')){
        prompts.push({
            type:'list',
            name:'supplierId',
            message:'New supplier:',
            choices: suppliers.map(s=>({
                name:s.name,
                value:s.id
            }))
        });
    }

    prompts.push({
        type:'list',
        name:'navigation',
        message:'Choose where to navigate to:',
        choices:[
            { name:'Submit Update', value:'submit'},
            { name:'Back to field selection', value:'back_fields' },
            { name:'Back to main menu', value:'back' },
            { name:'Exit', value:'exit' } 
        ]
    });
    return inquirer.prompt(prompts);
}

//Deletion confimation
const promptConfirmDelete = async(productName)=>{

    const { confirm } = await inquirer.prompt([
        {
            type:'confirm',
            name:'confirm',
            message:`Are you sure you wish to delete ${productName}?`,
            default:false 
        },
        {
             type:'list',
            name:'navigation',
            message:'Where would you like to go?',
            choices:[
                { name:'Submit', value:'submit'},
                { name:'Back to menu', value:'back' },
                { name:'Exit application', value:'exit'}
            ]
        }
    ]);

    return confirm;
}




module.exports={
    showMainMenu,
    promptNewSupplier,
    promptNewProduct,
    promptSelectProduct,
    promptRefillProduct,
    promptRecordSale,
    promptUpdateFields,
    promptUpdateProductValues,
    promptConfirmDelete


}
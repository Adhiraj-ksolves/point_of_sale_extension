{
    'name': 'Point of Sale Extension',
    'version': '18.0.1.0.0',
    'summary': 'Point of Sale extension with new functionality',
    'description': 'Point of Sale extension with new functionality',
    'author': 'Adhiraj Ojha',
    'category': 'Business & Billing',
    'license': 'LGPL-3',
    'depends': ['base', 'point_of_sale', 'product'],
    'data': [
        'views/discount_button.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'point_of_sale_extension/static/src/app/tip_cutom/product_tip_button.js',
            # 'point_of_sale_extension/static/src/app/tip_cutom/product_tip_button_template.xml',
            'point_of_sale_extension/static/src/app/auto_tip_from_setting/auto_tip.js',
            'point_of_sale_extension/static/src/app/auto_tip_from_setting/tip_remove_orderline.js',
            # 'point_of_sale_extension/static/src/app/auto_tip_from_setting/auto_tip_xml.xml',

            # 'point_of_sale_extension/static/src/app/tip_hide_payment_screen/hide_tip_payment.xml',
            'point_of_sale_extension/static/src/app/tip_hide_payment_screen/tip_hide_payment.js'
        ],
    },
    'installable': True,
    'application': True,
}

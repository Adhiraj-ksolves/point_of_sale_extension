from odoo import models, fields

class PosConfig(models.Model):
    _inherit = 'pos.config'
    auto_tip_percentage = fields.Float("Auto Tip Percentage")
    tip_product_id = fields.Many2one('product.product', string="Tip Product")

class ResConfigSettings(models.TransientModel):
    _inherit = 'res.config.settings'
    pos_auto_tip_percentage = fields.Float(related='pos_config_id.auto_tip_percentage',readonly=False,config_parameter='point_of_sale_extension.auto_tip_percentage')

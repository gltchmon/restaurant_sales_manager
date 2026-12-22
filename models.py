from app import db


class Restaurant(db.Model):
    __tablename__ = 'restaurants'

    restaurant_id = db.Column(db.Integer, primary_key = True)
    restaurant_name = db.Column(db.Text, unique = True, nullable = False)
    password = db.Column(db.Text, nullable = False)

    menu = db.relationship("Menu", back_populates = "restaurant", uselist = True)
    sales = db.relationship("Sale",  back_populates = 'restaurant', uselist = True)

    def __repr__(self):
        return f"Restaurant: {self.restaurant_name}"

class Menu(db.Model):
    __tablename__ = 'menus'

    item_id = db.Column(db.Integer, primary_key = True)
    item_name = db.Column(db.Text)
    restaurant_id = db.Column(db.Integer, db.ForeignKey('restaurants.restaurant_id'))
    price = db.Column(db.Integer)

    sales = db.relationship("Sale", back_populates = "menu", uselist = True)
    restaurant = db.relationship("Restaurant", back_populates = "menu")

    def __repr__(self):
        return f"Menu item: {self.item_name}"

class Sale(db.Model):
    __tablename__ = 'sales'

    sale_id = db.Column(db.Text, primary_key = True)
    date = db.Column(db.Date, nullable = False)
    restaurant_id = db.Column(db.Integer, db.ForeignKey('restaurants.restaurant_id'),nullable = False)
    menu_item = db.Column(db.Integer, db.ForeignKey('menus.item_id')) 
    quantity = db.Column(db.Integer, nullable =  False)
    total = db.Column(db.Integer, nullable = False)

    restaurant = db.relationship("Restaurant", back_populates = "sales")
    menu = db.relationship("Menu", back_populates = "sales")

    def __repr__(self):
        return f"Sale: {self.date}, {self.menu_item},  {self.total}"

    

    
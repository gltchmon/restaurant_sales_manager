from flask import render_template, request, jsonify
from models import *


def register_routes(app,db):

    @app.route('/')
    def index():
        restaurants = Restaurant.query.all()
        return render_template('index.html')

    @app.route('/sales')
    def sales():
        # needs to be changed to current user id
        menuItems = Menu.query.filter(Menu.restaurant_id == "1").all()
        return render_template('sales.html', menuItems = menuItems)

    @app.route('/sales/submitSales', methods = ['POST'])
    def submitSales():
        return "hello"
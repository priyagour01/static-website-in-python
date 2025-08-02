from django.shortcuts import render

# Create your views here.

def home(request):
    return render(request,'home.html')

def about(request):
    return render(request,'about.html')

def shop(request):
    return render(request,'shop.html')

def menu(request):
    return render(request,'menu.html')

def register(request):
    return render(request,'register.html')

def login(request):
    return render(request,'login.html')

def product(request):
    return render(request,'product.html')

def cart(request):
    return render(request,'cart.html')

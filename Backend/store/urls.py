from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshSlidingView

urlpatterns = [
    path('register/', views.register),
    path('token/', TokenObtainPairView.as_view(), name = 'token_obtain_pair'),
    path('token/refresh', TokenRefreshSlidingView.as_view(), name='token_refresh'),
    path('products/', views.ProductList, name='product-list'),
    path('products/<int:pk>/', views.ProductDetail, name='product-detail'),
    path('categories/', views.CategoryList, name='category-list'),
    path('cart/', views.CartDetail, name='cart-detail'),
    path('cart/add/', views.AddToCart, name='add-to-cart'), 
    path('cart/remove/', views.RemoveFromCart, name='remove-from-cart'),
    path('cart/update/', views.UpdateCartItem, name='update-cart-item'),
    path('order/create/', views.Create_order, name='create_order')
]
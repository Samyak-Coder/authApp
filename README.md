
## what's happening with secureStore

First page is Login Page, the credentials once recieved are cached, and the user is routed (screen in replaced on stack here) to the home.
the _layout on every mount checks if there is any user cred cached via the secure store and routes to the suitable page.

standard GDC code is used from the GDC_RN documentations, 

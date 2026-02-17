# Tech Stack I used

MongoDB
Express
NodeJS
ThunderClient - API Testing

# Assumptions made

Ok I didn't do over assumption. I tried to build the feature which was told to make.

# How did we do the Idempotency test

we just checked if there is a payment with similar attempt id, if it exists the coins will not be credited again.

# What if two captured attempts come in?

the coins will not be credited for the second captured attempt, only for the first captured attempt
"""What a desk has, kept up to date by hand."""


class Desk:
    def __init__(self):
        self.price = None
        self.shares = None
        self.cash = None
        self.best = 0

    def on_price(self, price):
        self.price = price
        self.refresh()

    def on_shares(self, shares):
        self.shares = shares
        self.refresh()

    def on_cash(self, cash):
        self.cash = cash
        self.refresh()

    def refresh(self):
        if None in (self.price, self.shares, self.cash):
            return
        total = self.price * self.shares + self.cash
        if total > self.best:
            self.best = total
            print("best so far:", total)


desk = Desk()
desk.on_price(50)
desk.on_shares(10)
desk.on_cash(1000)
desk.on_price(52)

# The desk buys 10 more shares and pays 520 for them.
desk.on_shares(20)
desk.on_cash(480)

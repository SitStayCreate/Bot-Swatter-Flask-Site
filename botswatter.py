from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def welcome():
    if request.method == 'POST':
        # form has been submitted
        username = request.form['username']
        password = request.form['password']
        return render_template(
            "welcome.html",
                            username=username, password=password
                           )
    else:
        return render_template('login.html')

@app.route('/login.html')
def login():
    return render_template('login.html')

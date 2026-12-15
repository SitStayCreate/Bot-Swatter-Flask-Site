from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def success():
    if request.method == 'POST':
        # form has been submitted
        username = request.form['username']
        password = request.form['password']
        return render_template(
            "success.html",
                            username=username, password=password
                           )
    else:
        return render_template('login.html')

@app.route('/redirect')
def redirect():
    return render_template('redirect.html')

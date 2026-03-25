import io
import sys
from rembg import remove

try:
    with open("profile.jpg", "rb") as i:
        input_data = i.read()
    output_data = remove(input_data)
    with open("profile.png", "wb") as o:
        o.write(output_data)
    print("Success")
except Exception as e:
    print("Error:", e)

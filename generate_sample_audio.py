from gtts import gTTS
import os

text = "I am feeling very anxious about my work and I need some help."
tts = gTTS(text=text, lang='en')
tts.save("sample_user_input.mp3")

# Convert to 16kHz mono 16-bit PCM WAV for easier processing by the ML service
os.system("ffmpeg -y -i sample_user_input.mp3 -ar 16000 -ac 1 -f s16le sample_user_input.raw")
print("Generated sample_user_input.raw")

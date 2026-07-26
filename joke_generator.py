#!/usr/bin/env python3
"""
Random Joke Generator using Official Joke API
API: https://official-joke-api.appspot.com/
"""

import requests
import json
import sys


def get_random_joke():
    """Fetch a random joke from the Official Joke API"""
    try:
        response = requests.get(
            'https://official-joke-api.appspot.com/random_joke'
        )
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as error:
        print(f'Error fetching joke: {error}')
        raise


def get_jokes_by_type(joke_type='general', count=5):
    """Fetch jokes of a specific type"""
    try:
        response = requests.get(
            f'https://official-joke-api.appspot.com/jokes/{joke_type}/random?count={count}'
        )
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as error:
        print(f'Error fetching jokes: {error}')
        raise


def display_joke(joke):
    """Display a joke in a formatted way"""
    print('\n' + '='*60)
    print('🎭 JOKE OF THE DAY 🎭')
    print('='*60)
    print(f'\n📝 {joke["setup"]}\n')
    print(f'😂 {joke["punchline"]}\n')
    print('='*60 + '\n')


def display_jokes(jokes):
    """Display multiple jokes"""
    print('\n' + '='*60)
    print('🎭 JOKE COLLECTION 🎭')
    print('='*60)
    
    for i, joke in enumerate(jokes, 1):
        print(f'\n[{i}] {joke["setup"]}')
        print(f'    → {joke["punchline"]}')
    
    print('\n' + '='*60 + '\n')


def main():
    """Main function - Get and display a random joke"""
    print('🚀 Loading a random joke...\n')
    try:
        joke = get_random_joke()
        display_joke(joke)
    except Exception as error:
        print(f'Failed to get joke: {error}')
        sys.exit(1)


def main_by_type(joke_type='programming'):
    """Get multiple jokes by type"""
    print(f'🚀 Loading {joke_type} jokes...\n')
    try:
        jokes = get_jokes_by_type(joke_type, count=5)
        display_jokes(jokes)
    except Exception as error:
        print(f'Failed to get jokes: {error}')
        sys.exit(1)


if __name__ == '__main__':
    if len(sys.argv) > 1:
        main_by_type(sys.argv[1])
    else:
        main()

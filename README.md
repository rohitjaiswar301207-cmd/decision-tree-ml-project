# Decision Tree ML Project — Student Pass/Fail Prediction

**Project by:** Rohit Jaiswar  
**Course:** SY BSc Data Science  
**Subject:** Machine Learning

## Overview
This project demonstrates a Decision Tree Classifier that predicts a sample student's outcome using two features: daily study hours and attendance percentage. It includes an interactive educational website and a Python model built with Scikit-learn.

> **Important:** The small dataset is synthetic and used only for learning. Predictions must not be used to make real academic decisions.

## Project contents
- `index.html`, `style.css`, `script.js` — responsive interactive website
- `model/decision_tree.py` — Python training, evaluation and visualization script
- `requirements.txt` — Python dependencies
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment workflow

## Run the website
Open `index.html` in a browser. No build step is required.

## Run the Python model
Use Python 3.9 or newer:

```bash
python -m pip install -r requirements.txt
python model/decision_tree.py
```

The script prints accuracy, confusion matrix and classification report, then saves `decision_tree_visualization.png`.

## Concepts demonstrated
- Supervised learning and classification
- Root, decision, branch and leaf nodes
- Gini impurity and entropy
- Train/test split
- Accuracy, precision, recall and F1-score
- Overfitting control using `max_depth` and `min_samples_leaf`

## Deploy the website with GitHub Pages
1. Create a **public** GitHub repository named `decision-tree-ml-project`.
2. Upload all project files and folders to the repository root.
3. Open **Settings → Pages** and select **GitHub Actions** as the deployment source.
4. Open the **Actions** tab and wait for the Pages workflow to complete.
5. Your website will be published at `https://YOUR-USERNAME.github.io/decision-tree-ml-project/`.

The workflow in `.github/workflows/pages.yml` deploys the static website when changes are pushed to `main`.

## Learning outcome
After completing this project, a learner should be able to explain how a Decision Tree uses feature-based splits, train a basic classifier, evaluate predictions and understand why controlling tree depth helps reduce overfitting.

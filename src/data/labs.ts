import {
  ChartScatter,
  Lightbulb,
  Network,
  TrendingUp,
  Workflow,
  Boxes,
  Trees,
  Radar,
  Axis3d,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export interface Lab {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** External documentation URL. Leave undefined for informational cards. */
  url?: string;
}

// Central lab directory. Add a new lab here; omit `url` for non-clickable info cards.
export const labs: Lab[] = [
  {
    id: "regression",
    title: "Regression Lab",
    description:
      "Learn about regression algorithms, from simple linear regression to advanced techniques.",
    icon: TrendingUp,
    url: "https://alwinvj.github.io/Linear_Regression_Lab/",
  },
  {
    id: "classification",
    title: "Classification Lab",
    description:
      "Explore classification algorithms like Logistic Regression, SVM, Decision Trees and more.",
    icon: ChartScatter,
    url: "https://alwinvj.github.io/Classification_Lab/",
  },
  {
    id: "boosting",
    title: "Boosting Lab",
    description: "Understand boosting methods such as AdaBoost, Gradient Boosting and XGBoost.",
    icon: Network,
    url: "https://alwinvj.github.io/Boosting-Lab/",
  },
  {
    id: "kmeans",
    title: "K-Means Clustering Lab",
    description: "Learn the K-Means clustering algorithm and its applications.",
    icon: Boxes,
    url: "https://alwinvj.github.io/k-means-clustering-learn/",
  },
  {
    id: "hierarchical",
    title: "Hierarchical Clustering Lab",
    description: "Explore hierarchical clustering with dendrograms and linkage criteria.",
    icon: Workflow,
    url: "https://alwinvj.github.io/hierarchical-clustering-lab/",
  },
  {
    id: "dbscan",
    title: "DBSCAN Lab",
    description:
      "Explore density-based spatial clustering, understand core points, noise, epsilon, and MinPts.",
    icon: Radar,
    url: "https://alwinvj.github.io/DBSCAN-lab/",
  },
  {
    id: "random-forest",
    title: "Random Forest Lab",
    description:
      "Explore Random Forest, understand ensemble learning, and experiment with decision trees working together to make predictions.",
    icon: Trees,
    url: "https://alwinvj.github.io/Random_Forest/",
  },
  {
    id: "pca",
    title: "PCA Laboratory",
    description:
      "An interactive learning laboratory dedicated to understanding Principal Component Analysis (PCA), its mathematical foundations, dimensionality reduction process, and practical applications.",
    icon: Axis3d,
    url: "https://alwinvj.github.io/PCA/",
  },
  {
    id: "tsne-svd",
    title: "t-SNE & SVD Laboratory",
    description:
      "An interactive educational laboratory exploring t-Distributed Stochastic Neighbor Embedding (t-SNE) and Singular Value Decomposition (SVD) for dimensionality reduction, including mathematical foundations, visualizations, and practical applications.",
    icon: Waypoints,
    url: "https://alwinvj.github.io/tsne-svd-laboratory/",
  },
  {
    id: "coming-soon",
    title: "More Labs Coming Soon",
    description: "Stay tuned for more Machine Learning resources and learning labs.",
    icon: Lightbulb,
  },
];

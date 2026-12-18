/**
 * Content for the Image project page, extracted from `asm_image.ipynb`.
 * Only notebook text, tables and figure outputs — no source code.
 */

export const pageTitle = "MUSIC GENRE CLASSIFICATION FROM ALBUM COVERS"

export const problem =
  "This analysis classifies album cover images into 20 music genres. It covers exploratory data analysis (EDA), duplicate and label-conflict removal, handcrafted OpenCV baselines, and transfer learning benchmarks comparing ResNet50 and ViT-B/16 under feature-extraction and fine-tuning strategies."

export const dataset = {
  "Data source": "eong/20k-Album-Covers-within-20-Genres",
  "url": "https://huggingface.co/datasets/eong/20k-Album-Covers-within-20-Genres",
  "Dataset description": "The dataset focuses on album cover images representing 20 different music genres, containing 20,000 RGB images at 300x300 resolution (1,000 samples per genre)."
}

export const sections = [
  {
    "id": "image-eda",
    "title": "01 - EDA",
    "defaultOpen": true,
    "blocks": [
      {
        "type": "heading",
        "text": "01.1 - Load data and overview",
        "level": 3
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Samples",
            "value": "20,000"
          },
          {
            "label": "Genres (classes)",
            "value": "20"
          },
          {
            "label": "Resolution",
            "value": "300 x 300 RGB"
          }
        ]
      },
      {
        "type": "output",
        "content": "Raw class names: ['Blues', 'Classical', 'Country', 'DeathMetal', 'DoomMetal', 'DrumNBass', 'Electronic', 'Folk', 'Grime', 'HeavyMetal', 'HipHop', 'Jazz', 'LoFi', 'Pop', 'PsychedelicRock', 'Punk', 'Reggae', 'Rock', 'Soul', 'Techno']"
      },
      {
        "type": "output",
        "content": "Total samples: 20,000\nTotal labels: 20\nList labels (genre): ['Blues', 'Classical', 'Country', 'DeathMetal', 'DoomMetal', 'DrumNBass', 'Electronic', 'Folk', 'Grime', 'HeavyMetal', 'HipHop', 'Jazz', 'LoFi', 'Pop', 'PsychedelicRock', 'Punk', 'Reggae', 'Rock', 'Soul', 'Techno']"
      },
      {
        "type": "heading",
        "text": "Conclusion",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* **Total samples:** 20,000 album cover images\n* **Total labels:** 20 balanced music genres (`Blues`, `Classical`, `Country`, `DeathMetal`, `DoomMetal`, `DrumNBass`, `Electronic`, `Folk`, `Grime`, `HeavyMetal`, `HipHop`, `Jazz`, `LoFi`, `Pop`, `PsychedelicRock`, `Punk`, `Reggae`, `Rock`, `Soul`, `Techno`)\n* **Features:** `image` (PIL RGB image) and `label` (categorical integer ID `0–19`)"
      },
      {
        "type": "heading",
        "text": "01.2 - Data quality check",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "1. Size check (>= 128px)\n2. Color channel inspection\n3. Brightness check\n4. Check duplicate by hashing\n\n**Integrity check:** All **20,000** album-cover images were processed successfully, with **0 corrupted or unreadable images**. The audit also extracted image dimensions, color mode, hashes (`MD5`, `pHash`), and color/contrast statistics for subsequent checks."
      },
      {
        "type": "output",
        "content": "Total valid images: 20,000\nTotal error/corrupted images: 0"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "idx",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "label_id",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "genre"
          },
          {
            "key": "c4",
            "label": "orig_mode"
          },
          {
            "key": "c5",
            "label": "width",
            "align": "right"
          },
          {
            "key": "c6",
            "label": "height",
            "align": "right"
          },
          {
            "key": "c7",
            "label": "min_side",
            "align": "right"
          },
          {
            "key": "c8",
            "label": "aspect_ratio",
            "align": "right"
          },
          {
            "key": "c9",
            "label": "md5"
          },
          {
            "key": "c10",
            "label": "phash"
          },
          {
            "key": "c11",
            "label": "r_mean",
            "align": "right"
          },
          {
            "key": "c12",
            "label": "g_mean",
            "align": "right"
          },
          {
            "key": "c13",
            "label": "b_mean",
            "align": "right"
          },
          {
            "key": "c14",
            "label": "contrast_std",
            "align": "right"
          },
          {
            "key": "c15",
            "label": "saturation",
            "align": "right"
          },
          {
            "key": "c16",
            "label": "brightness",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "10650",
            "c1": "10650",
            "c2": "10",
            "c3": "HipHop",
            "c4": "RGB",
            "c5": "300",
            "c6": "300",
            "c7": "300",
            "c8": "1.0",
            "c9": "d791d456604b6beca5dc55c9c30650a1",
            "c10": "915e6ed3810c6eb3",
            "c11": "37.274978",
            "c12": "34.271622",
            "c13": "30.638944",
            "c14": "24.270282",
            "c15": "40.302678",
            "c16": "37.608778"
          },
          {
            "c0": "2041",
            "c1": "2041",
            "c2": "2",
            "c3": "Country",
            "c4": "RGB",
            "c5": "300",
            "c6": "300",
            "c7": "300",
            "c8": "1.0",
            "c9": "f53574ea70ce55c9a712998f2a1e340b",
            "c10": "ed2713d8756e6805",
            "c11": "110.311722",
            "c12": "93.010067",
            "c13": "105.031411",
            "c14": "59.420651",
            "c15": "108.353044",
            "c16": "122.841500"
          },
          {
            "c0": "8668",
            "c1": "8668",
            "c2": "8",
            "c3": "Grime",
            "c4": "RGB",
            "c5": "300",
            "c6": "300",
            "c7": "300",
            "c8": "1.0",
            "c9": "4986d054d042e8b902adc996dc22bae7",
            "c10": "d4300add2ff13d70",
            "c11": "157.297244",
            "c12": "157.851778",
            "c13": "154.620433",
            "c14": "101.205236",
            "c15": "4.578622",
            "c16": "157.997756"
          },
          {
            "c0": "1114",
            "c1": "1114",
            "c2": "1",
            "c3": "Classical",
            "c4": "RGB",
            "c5": "300",
            "c6": "300",
            "c7": "300",
            "c8": "1.0",
            "c9": "6dd705a247fac56cfbe5d23104ff9f4c",
            "c10": "b64a6bf8059af483",
            "c11": "99.560111",
            "c12": "126.777678",
            "c13": "139.356011",
            "c14": "74.850814",
            "c15": "85.930556",
            "c16": "142.209033"
          },
          {
            "c0": "13902",
            "c1": "13902",
            "c2": "13",
            "c3": "Pop",
            "c4": "RGB",
            "c5": "300",
            "c6": "300",
            "c7": "300",
            "c8": "1.0",
            "c9": "d063456a2b868325229eb8b728ad5a0b",
            "c10": "97855a9381386dfa",
            "c11": "133.388733",
            "c12": "120.060444",
            "c13": "107.357578",
            "c14": "78.415978",
            "c15": "70.651378",
            "c16": "133.404289"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.3 - Dataset Scale and Labels Distribution",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Class balance:** The dataset contains **20,000 valid images** across **20 genres**, with exactly **1,000 images per genre** (`Min = 1,000`, `Max = 1,000`). The raw dataset is therefore perfectly balanced."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "Total valid images",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Total labels",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Min label count",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Max label count",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "20000",
            "c2": "20",
            "c3": "1000",
            "c4": "1000"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/image/fig-01.png",
        "alt": "Bar chart showing the distribution of 20 music genres in the dataset, with each genre having exactly 1,000 album cover images.",
        "caption": "Genre Distribution Across 20 Music Genres (1,000 samples each)"
      },
      {
        "type": "heading",
        "text": "01.4 - Image Resolution",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Uniform resolution:** All **20,000 images (100%)** have a resolution of **300 × 300 pixels** (`aspect_ratio = 1.0`), with **0 low-resolution images** (`< 128 px`) and **0 non-square images**.\n* **Preprocessing takeaway:** The square images can be resized to `224 × 224` for `ResNet50` and `ViT-B/16` without changing their aspect ratio."
      },
      {
        "type": "output",
        "content": "Images with shortest side < 128 px: 0 (0.00%)\nNon-square images: 0 (0.00%)\nTop 5 most common dimensions (width x height):"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "width",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "height",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "percentage",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "300",
            "c2": "300",
            "c3": "20000",
            "c4": "100.0"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.5 - Image Original Color Mode",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Color mode consistency:** All **20,000 images** are in `RGB` mode (`orig_mode = RGB`), so the audit found no grayscale, palette, or `RGBA` images in this dataset."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "orig_mode"
          },
          {
            "key": "c1",
            "label": "",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "RGB",
            "c1": "20000"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.6 - Image duplicate and Label conflict",
        "level": 3
      },
      {
        "type": "heading",
        "text": "01.6.1 - Exact duplicate",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* **Exact duplicates & conflicts:** `MD5` hashing identifies **699 exact-duplicate groups**. Of these, **674 groups (96.4%)** contain images assigned to more than one genre.\n* **Impact:** Identical image content associated with conflicting labels introduces label ambiguity and should be addressed before splitting the data."
      },
      {
        "type": "output",
        "content": "Exact duplicate groups: 699\nMD5 duplicate groups with conflicting labels: 674"
      },
      {
        "type": "heading",
        "text": "01.6.2 - Perceptual duplicate",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* **Near-duplicate & conflict rate:** Perceptual hashing (`pHash`) identifies **852 near-duplicate groups**, of which **695 groups** contain conflicting genre labels. The displayed example has the same `pHash` under `Blues`, `Pop`, and `Rock`.\n* **Preprocessing decision:** Conflicting exact and near-duplicates need to be handled before the train/validation/test split to reduce label ambiguity and cross-split leakage."
      },
      {
        "type": "output",
        "content": "Near-duplicate groups: 852\npHash groups with conflicting labels: 695\n\nExample of a pHash group with multiple different labels:"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "idx",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "genre"
          },
          {
            "key": "c3",
            "label": "width",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "height",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "phash"
          }
        ],
        "rows": [
          {
            "c0": "719",
            "c1": "719",
            "c2": "Blues",
            "c3": "300",
            "c4": "300",
            "c5": "806a5ab37e3435ad"
          },
          {
            "c0": "13640",
            "c1": "13640",
            "c2": "Pop",
            "c3": "300",
            "c4": "300",
            "c5": "806a5ab37e3435ad"
          },
          {
            "c0": "17571",
            "c1": "17571",
            "c2": "Rock",
            "c3": "300",
            "c4": "300",
            "c5": "806a5ab37e3435ad"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.7 - Color",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "Color (Brightness, Saturation) distribution\n\n* **Brightness and saturation:** The boxplots show differences in brightness (`HSV V`) and saturation (`HSV S`) distributions across genres, while also showing substantial overlap between genres.\n* **Modeling takeaway:** Brightness and saturation alone are not sufficient to distinguish all 20 genres. Preserving color information during augmentation is therefore important."
      },
      {
        "type": "figure",
        "src": "figures/image/fig-02.png",
        "alt": "Two stacked boxplots comparing HSV brightness (V) and saturation (S) distributions across all 20 music genres, showing noticeable shifts but substantial overlap.",
        "caption": "Brightness (HSV V) and Saturation (HSV S) Distribution by Genre"
      },
      {
        "type": "heading",
        "text": "01.8 - Genre Sample Grid",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Visual diversity:** The sample grid illustrates variation in album-cover artwork across genres, including illustrated artwork, photography, and minimalist or typographic designs.\n* **Label-conflict context:** The grid provides visual examples of the dataset, while the duplicate-label conflicts are quantified separately in Section `01.6`."
      },
      {
        "type": "figure",
        "src": "figures/image/fig-03.png",
        "alt": "4x5 sample grid displaying representative 300x300 album cover images for each of the 20 music genres.",
        "caption": "Sample Album Cover Grid Across All 20 Genres"
      },
      {
        "type": "heading",
        "text": "2.5 - Class Separability Probing: Pretrained Feature Extractor + UMAP & k-NN",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "To assess how separable the 20 music genres are in a generic visual feature space before training, we extract embeddings from a stratified sample of 2,000 album covers using a pretrained `ResNet50` (`IMAGENET1K_V2`) backbone, project them to 2D with UMAP, and evaluate a zero-shot k-NN classifier.\n\n* **Zero-shot separability:** The pretrained `ResNet50` embedding + k-NN classifier achieves **16.00% accuracy** across 20 genres, compared with **5.00%** for random guessing.\n* **Feature-space overlap:** The UMAP projection shows substantial overlap among genre embeddings rather than clearly separated genre clusters.\n* **Modeling implication:** Generic pretrained visual features provide some genre information, but the observed overlap motivates adapting the representations to album-cover imagery."
      },
      {
        "type": "output",
        "content": "Zero-shot ResNet50 Embedding + k-NN Accuracy (20 classes): 16.00% (Random guess = 5.00%)"
      },
      {
        "type": "figure",
        "src": "figures/image/fig-04.png",
        "alt": "2D UMAP projection of zero-shot pretrained ResNet50 embeddings from 2,000 stratified album covers, showing heavy overlap across genres (16.00% k-NN accuracy).",
        "caption": "UMAP Projection of Pretrained ResNet50 Embeddings (Zero-Shot k-NN)"
      }
    ]
  },
  {
    "id": "image-preprocessing",
    "title": "02 - Data Preprocessing",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "markdown",
        "content": "Based on the EDA findings, the preprocessing pipeline applies three core steps before model training:\n1. **Deduplication & Label Conflict Removal:** Group exact duplicates (`MD5`) and near-duplicates (`pHash` with Hamming distance $\\le 4$ via 5-band LSH). Groups with conflicting genre labels are removed entirely to prevent label noise and cross-split leakage, while same-label duplicate groups retain one representative image.\n2. **Stratified Split:** Partition the cleaned dataset into **70% Train / 15% Validation / 15% Test** stratified across all 20 genres and persist the splits to `CKPT_DIR`.\n3. **Local SSD Caching & Label-Preserving Augmentation:** Cache clean RGB images locally (`/content/album_img_cache`) for fast I/O (`NUM_WORKERS=0`). Horizontal flipping (`RandomHorizontalFlip`) and `RandomErasing` are omitted, and `hue=0.0` is enforced in `ColorJitter` to preserve album typography, band logos, and genre-characteristic color palettes."
      },
      {
        "type": "output",
        "content": "Found fixed v3 split data on Drive, reloading...\nTrain size: 12,455 | Val size: 2,669 | Test size: 2,669\nData Leakage Check: PASSED (0 overlap)"
      },
      {
        "type": "heading",
        "text": "Preprocessing Summary",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* **Cleaned dataset scale:** Deduplication and conflict removal retain **17,793** clean, unique album covers, split into **12,455 Train**, **2,669 Validation**, and **2,669 Test** samples.\n* **Leakage verification:** Cross-split overlap check **PASSED (0 overlap)**, ensuring an unbiased evaluation on the Validation and Test sets."
      }
    ]
  },
  {
    "id": "image-model-training",
    "title": "03 - Model Training",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "heading",
        "text": "03.1 - Baseline: OpenCV Handcrafted Features (Color Histogram + LBP + HOG)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "To establish a non-deep-learning reference point, we extract traditional computer vision features—HSV color histograms, Local Binary Patterns (LBP), and Histogram of Oriented Gradients (HOG)—and train a Logistic Regression classifier.\n\n* **Overall performance:** The handcrafted OpenCV baseline achieves **13.49% Test Top-1 Accuracy** and **0.1260 Macro F1**, compared with **16.00% accuracy** from the zero-shot `ResNet50` embedding + k-NN probe.\n* **Feature limitation:** The handcrafted baseline uses color, texture, and edge features; its test accuracy is lower than the zero-shot deep-feature probe, providing a motivation to evaluate pretrained deep models."
      },
      {
        "type": "output",
        "content": "[OpenCV Handcrafted Baseline] Test Top-1 Acc: 13.49% | Macro F1: 0.1260"
      },
      {
        "type": "heading",
        "text": "03.2 - Pretrained Backbones & Improved Training Pipeline (v3)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "We benchmark two complementary vision architectures—a CNN (**ResNet50**) and a Vision Transformer (**ViT-B/16**)—under two adaptation strategies:\n* **Feature Extractor (Frozen Backbone):** Freeze all backbone weights (keeping `BatchNorm` in `eval()` mode for ResNet50) and train only the linear classification head.\n* **Controlled Fine-Tuning:**\n  * **ResNet50:** Unfreeze `layer3 + layer4 + fc` (`epochs=20`, `backbone_lr=1e-4`, `head_lr=5e-4`).\n  * **ViT-B/16:** Unfreeze `blocks[-4:] + norm + head` (`backbone_lr=2e-5` with **Layer-wise LR Decay** `0.85`, `head_lr=3e-4`, `weight_decay=0.05`).\n  * Regularization & optimization: **Linear Warmup + Cosine Annealing**, **Label Smoothing (0.1)**, **Mixup + CutMix**, **DropPath (0.1)**, and **Gradient Clipping (`max_norm=1.0`)**, with checkpointing and early stopping driven by **`val_macro_f1`**."
      },
      {
        "type": "heading",
        "text": "03.3 - `ResNet50` — Strategy A: Feature Extractor (Frozen Backbone)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Model configuration:** The `ResNet50` Feature Extractor trains **40,980 parameters**, equivalent to **0.17%** of the **23,549,012** total parameters.\n* **Recorded result:** The training output reports a best Validation Macro F1 of **0.2457** for the restored checkpoint."
      },
      {
        "type": "output",
        "content": "[resnet50 | feature_extractor] Trainable params: 40,980 / 23,549,012 (0.17%)\n🔄 Checkpoint detected at /content/drive/MyDrive/Album_Genre_Outputs/v3_improved/ckpt_resnet50_fe_v3.pt. Restoring...\n✅ Restoration complete! Resuming from Epoch 11/10 (Best Val Macro F1: 0.2457)\n⚡ Model resnet50_fe_v3.pt has already finished training previously. Reloading the best checkpoint..."
      },
      {
        "type": "heading",
        "text": "03.4 - `ResNet50` — Strategy B: Fine-Tuning (`layer3 + layer4`, `epochs=20`, `backbone_lr=1e-4` + Mixup/CutMix)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Model configuration:** Fine-tuning `layer3 + layer4` makes **22,104,084 of 23,549,012 parameters trainable (93.86%)**.\n* **Recorded result:** The training output reports a best Validation Macro F1 of **0.3184**, higher than the **0.2457** reported for the frozen `ResNet50` Feature Extractor."
      },
      {
        "type": "output",
        "content": "[resnet50 | fine_tune] Trainable params: 22,104,084 / 23,549,012 (93.86%)\n🔄 Checkpoint detected at /content/drive/MyDrive/Album_Genre_Outputs/v3_improved/ckpt_resnet50_ft_v3.pt. Restoring...\n✅ Restoration complete! Resuming from Epoch 20/20 (Best Val Macro F1: 0.3184)\n⚡ Model resnet50_ft_v3.pt has already finished training previously. Reloading the best checkpoint..."
      },
      {
        "type": "heading",
        "text": "03.5 - `ViT-B/16` — Strategy A: Feature Extractor (Frozen Backbone)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Model configuration:** The frozen `ViT-B/16` trains **15,380 of 85,814,036 parameters (0.02%)**.\n* **Recorded result:** The training output reports a best Validation Macro F1 of **0.3004**, higher than the **0.2457** reported for the frozen `ResNet50` Feature Extractor."
      },
      {
        "type": "output",
        "content": "[vit_base_patch16_224 | feature_extractor] Trainable params: 15,380 / 85,814,036 (0.02%)\n🔄 Checkpoint detected at /content/drive/MyDrive/Album_Genre_Outputs/v3_improved/ckpt_vit_b16_fe_v3.pt. Restoring...\n✅ Restoration complete! Resuming from Epoch 11/10 (Best Val Macro F1: 0.3004)\n⚡ Model vit_b16_fe_v3.pt has already finished training previously. Reloading the best checkpoint..."
      },
      {
        "type": "heading",
        "text": "03.6 - `ViT-B/16` — Strategy B: Fine-Tuning (`blocks[-4:] + norm`, Layer-wise LR Decay + Mixup/CutMix)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Model configuration:** Fine-tuning the last four transformer blocks makes **28,368,404 of 85,814,036 parameters trainable (33.06%)**.\n* **Recorded result:** The training output reports a best Validation Macro F1 of **0.3813**, the highest among the four pretrained model configurations reported in their training outputs."
      },
      {
        "type": "output",
        "content": "[vit_base_patch16_224 | fine_tune] Trainable params: 28,368,404 / 85,814,036 (33.06%)\n🔄 Checkpoint detected at /content/drive/MyDrive/Album_Genre_Outputs/v3_improved/ckpt_vit_b16_ft_v3.pt. Restoring...\n✅ Restoration complete! Resuming from Epoch 16/15 (Best Val Macro F1: 0.3813)\n⚡ Model vit_b16_ft_v3.pt has already finished training previously. Reloading the best checkpoint..."
      },
      {
        "type": "figure",
        "src": "figures/image/fig-05.png",
        "alt": "Validation loss and Top-1 accuracy learning curves comparing ResNet50 and ViT-B/16 under Feature Extractor and Fine-Tuning strategies.",
        "caption": "Learning Curve Comparison: ResNet50 vs. ViT-B/16 (FE & FT)"
      },
      {
        "type": "heading",
        "text": "03.7 - Learning Curve Comparison (`ResNet50` vs. `ViT-B/16`)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Architecture advantage:** Across both strategies, `ViT-B/16` consistently achieves lower validation loss and higher validation Top-1 accuracy than `ResNet50`. Global self-attention across image patches captures holistic album layout, typography, and artistic composition more effectively than local convolutional receptive fields.\n* **Impact of fine-tuning:** Adapting upper backbone layers provides a clear **+6–7 percentage point** accuracy lift for both architectures (`ResNet50`: ~27.0% $\\rightarrow$ ~33.6%; `ViT-B/16`: ~32.1% $\\rightarrow$ ~39.5%).\n* **Convergence & regularization:** `ViT-B/16 FT` converges fastest (reaching ~35% Val Top-1 by Epoch 4), while `ResNet50 FE` plateaus earliest (Epoch 6). Slight late-epoch divergence in `ViT-B/16 FT` validation loss after Epoch 9 confirms that checkpointing by `val_macro_f1` (Epoch 12) prevents over-fitting to dominant visual patterns."
      }
    ]
  },
  {
    "id": "image-testing-error-analysis",
    "title": "04 - Testing & Error Analysis",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "heading",
        "text": "04.1 - Independent Test Set Benchmark & Ensemble Comparison",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Deep learning vs. handcrafted baseline:** All four pretrained deep-learning models outperform the OpenCV baseline (**13.49% Test Top-1 / 0.1260 Test Macro F1**). The best single model, `ViT-B/16 FT`, reaches **36.31% Test Top-1** and **0.3499 Test Macro F1**.\n* **ViT-B/16 vs. ResNet50:** `ViT-B/16` performs better in both adaptation settings: Feature Extractor (**28.81%** vs. **24.77%** Test Top-1) and Fine-Tuning (**36.31%** vs. **31.25%**).\n* **Ensemble gain:** Weighted probability averaging (**0.7 `ViT-B/16 FT` + 0.3 `ResNet50 FT`**) gives the best test results: **37.17% Top-1**, **60.96% Top-3**, **73.21% Top-5**, and **0.3565 Macro F1**. The classification report also shows **37.17% accuracy** and **0.3565 macro-average F1** for this ensemble."
      },
      {
        "type": "output",
        "content": "=== TEST SET RESULTS COMPARISON TABLE (v3) ===\n🏆 Best model on Test set: Ensemble (0.7 ViT FT + 0.3 ResNet FT) (Top-1: 37.17%, Top-5: 73.21%, Macro F1: 0.3565)"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "Method"
          },
          {
            "key": "c2",
            "label": "Test Top-1 Acc (%)",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Test Top-3 Acc (%)",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Test Top-5 Acc (%)",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "Test Macro F1",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "OpenCV Handcrafted (HSV + LBP + HOG + LogReg)",
            "c2": "13.49",
            "c3": "-",
            "c4": "-",
            "c5": "0.1260"
          },
          {
            "c0": "1",
            "c1": "ResNet50 - Feature Extractor",
            "c2": "24.77",
            "c3": "49.04",
            "c4": "62.38",
            "c5": "0.2234"
          },
          {
            "c0": "2",
            "c1": "ResNet50 - Fine-tuning (layer3+4)",
            "c2": "31.25",
            "c3": "55.08",
            "c4": "67.7",
            "c5": "0.2926"
          },
          {
            "c0": "3",
            "c1": "ViT-B/16 - Feature Extractor",
            "c2": "28.81",
            "c3": "53.69",
            "c4": "65.64",
            "c5": "0.2658"
          },
          {
            "c0": "4",
            "c1": "ViT-B/16 - Fine-tuning (blocks[-4:])",
            "c2": "36.31",
            "c3": "60.36",
            "c4": "72.16",
            "c5": "0.3499"
          },
          {
            "c0": "5",
            "c1": "Ensemble (0.7 ViT FT + 0.3 ResNet FT)",
            "c2": "37.17",
            "c3": "60.96",
            "c4": "73.21",
            "c5": "0.3565"
          }
        ],
        "highlightBest": {
          "key": "c5",
          "mode": "max"
        }
      },
      {
        "type": "output",
        "content": "=== CLASSIFICATION REPORT (ENSEMBLE (0.7 VIT FT + 0.3 RESNET FT)) ===\n                 precision    recall  f1-score   support\n\n          Blues     0.2209    0.1439    0.1743       132\n      Classical     0.6943    0.7365    0.7148       148\n        Country     0.4625    0.5401    0.4983       137\n     DeathMetal     0.5802    0.6667    0.6205       141\n      DoomMetal     0.3394    0.4088    0.3709       137\n      DrumNBass     0.4304    0.4690    0.4488       145\n     Electronic     0.1744    0.1327    0.1508       113\n           Folk     0.2929    0.2231    0.2533       130\n          Grime     0.4912    0.4000    0.4409       140\n     HeavyMetal     0.4779    0.4710    0.4745       138\n         HipHop     0.5370    0.4361    0.4813       133\n           Jazz     0.4118    0.3111    0.3544       135\n           LoFi     0.2553    0.2748    0.2647       131\n            Pop     0.1558    0.1132    0.1311       106\nPsychedelicRock     0.2189    0.2782    0.2450       133\n           Punk     0.2607    0.3901    0.3125       141\n         Reggae     0.3750    0.4681    0.4164       141\n           Rock     0.1078    0.0932    0.1000       118\n           Soul     0.3645    0.3047    0.3319       128\n         Techno     0.3333    0.3592    0.3458       142\n\n       accuracy                         0.3717      2669\n      macro avg     0.3592    0.3610    0.3565      2669\n   weighted avg     0.3675    0.3717    0.3660      2669"
      },
      {
        "type": "figure",
        "src": "figures/image/fig-06.png",
        "alt": "20x20 confusion matrix for the best Ensemble model (0.7 ViT-B/16 FT + 0.3 ResNet50 FT) on the test set, highlighting strong performance on Classical and DeathMetal and confusion among Metal and Electronic subgenres.",
        "caption": "Test Set Confusion Matrix — Ensemble (0.7 ViT-B/16 FT + 0.3 ResNet50 FT)"
      },
      {
        "type": "heading",
        "text": "04.2 - Per-Class Performance & Confusion Matrix Analysis",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Highest-performing genres:** Genres with distinctive visual identities achieve strong F1 scores: **`Classical` (0.7148 F1, 73.65% recall)**—often featuring portraits of composers, orchestral photography, and serif typography—and **`DeathMetal` (0.6205 F1, 66.67% recall)**—characterized by dark palettes, gothic/illegible logos, and macabre artwork. **`Country` (0.4983)**, **`HipHop` (0.4813)**, **`HeavyMetal` (0.4745)**, **`DrumNBass` (0.4488)**, and **`Grime` (0.4409)** also show solid separability.\n* **Lowest-performing genres:** Broad, visually heterogeneous genres suffer the lowest F1 scores: **`Rock` (0.1000 F1, 9.32% recall)**, **`Pop` (0.1311 F1, 11.32% recall)**, **`Electronic` (0.1508 F1, 13.27% recall)**, and **`Blues` (0.1743 F1, 14.39% recall)**. These umbrella genres span decades of shifting design trends and overlap heavily with neighboring subgenres.\n* **Top-K vs. Top-1 gap:** While Top-1 accuracy is **37.17%**, **Top-5 accuracy reaches 73.21%**, demonstrating that the ensemble usually places the true genre among its top visual candidates even when fine-grained subgenre boundaries are ambiguous."
      },
      {
        "type": "output",
        "content": "=== TOP 10 MOST CONFUSED GENRE PAIRS ==="
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "True Genre"
          },
          {
            "key": "c2",
            "label": "Predicted Genre"
          },
          {
            "key": "c3",
            "label": "Count",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "61",
            "c1": "DoomMetal",
            "c2": "DeathMetal",
            "c3": "25"
          },
          {
            "c0": "51",
            "c1": "DeathMetal",
            "c2": "DoomMetal",
            "c3": "22"
          },
          {
            "c0": "90",
            "c1": "DrumNBass",
            "c2": "Techno",
            "c3": "21"
          },
          {
            "c0": "303",
            "c1": "Rock",
            "c2": "PsychedelicRock",
            "c3": "20"
          },
          {
            "c0": "331",
            "c1": "Techno",
            "c2": "DrumNBass",
            "c3": "20"
          },
          {
            "c0": "213",
            "c1": "LoFi",
            "c2": "Punk",
            "c3": "20"
          },
          {
            "c0": "111",
            "c1": "Folk",
            "c2": "Country",
            "c3": "18"
          },
          {
            "c0": "334",
            "c1": "Techno",
            "c2": "Grime",
            "c3": "18"
          },
          {
            "c0": "121",
            "c1": "Folk",
            "c2": "PsychedelicRock",
            "c3": "17"
          },
          {
            "c0": "132",
            "c1": "Grime",
            "c2": "DrumNBass",
            "c3": "17"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/image/fig-07.png",
        "alt": "Visual grid of high-confidence misclassified album covers from the test set alongside true labels, predicted labels, and confidence scores.",
        "caption": "High-Confidence Misclassified Album Cover Examples"
      },
      {
        "type": "heading",
        "text": "04.3 - Top Confused Genre Pairs & Misclassification Analysis",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Bidirectional subgenre confusion:** The largest error clusters occur between closely related musical subgenres that share nearly identical cover aesthetics:\n  * **Metal subgenres:** `DoomMetal` $\\rightarrow$ `DeathMetal` (**25** errors) and `DeathMetal` $\\rightarrow$ `DoomMetal` (**22** errors), totaling **47** bidirectional confusions, alongside `HeavyMetal` $\\rightarrow$ `DoomMetal`/`DeathMetal`.\n  * **Electronic/UK Bass subgenres:** `DrumNBass` $\\rightarrow$ `Techno` (**21**) and `Techno` $\\rightarrow$ `DrumNBass` (**20**), totaling **41** errors, plus `Techno` $\\rightarrow$ `Grime` (**18**) and `Grime` $\\rightarrow$ `DrumNBass` (**17**). Many of these releases use minimalist vinyl center-label artwork or geometric club graphics.\n  * **Rock & Folk crossovers:** `Rock` $\\rightarrow$ `PsychedelicRock` (**20**), `LoFi` $\\rightarrow$ `Punk` (**20**), `Folk` $\\rightarrow$ `Country` (**18**), and `Folk` $\\rightarrow$ `PsychedelicRock` (**17**).\n* **Root cause in visual examples:** High-confidence misclassifications (75.9%–90.1%) illustrate why album cover classification is inherently noisy from pixels alone: a `Pop` or `Folk` artist wearing a cowboy hat (e.g., Elvis, Willie Nelson) strongly triggers `Country`; a `Rock` metal-style album (*Master of Puppets*) triggers `HeavyMetal`; and plain vinyl record labels (`Techno`, `DrumNBass`) are visually indistinguishable from `Grime`."
      }
    ]
  },
  {
    "id": "image-conclusion",
    "title": "05 - Conclusion",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "heading",
        "text": "05.1 - Summary of Findings",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Dataset & Data Hygiene:** Starting from the `20k-Album-Covers-within-20-Genres` dataset, rigorous deduplication (`MD5` + `pHash` LSH) and label-conflict removal yielded **17,793** clean, leak-free album covers split **70/15/15** (`12,455` Train / `2,669` Val / `2,669` Test).\n* **Baseline vs. Pretrained Deep Models:** Handcrafted OpenCV features (`HSV + LBP + HOG`) reached only **13.49% Test Top-1 Accuracy (0.1260 Macro F1)**, whereas pretrained vision models delivered major gains. Fine-tuning outperformed frozen feature extraction for both `ResNet50` (`31.25%` vs. `24.77%`) and `ViT-B/16` (`36.31%` vs. `28.81%`).\n* **Best Model & Error Structure:** A probability ensemble of **0.7 `ViT-B/16 FT` + 0.3 `ResNet50 FT`** achieved the highest Test performance (**37.17% Top-1**, **60.96% Top-3**, **73.21% Top-5**, and **0.3565 Macro F1**). Visually distinct genres (`Classical` at `0.7148` F1, `DeathMetal` at `0.6205` F1) are classified reliably, whereas broad umbrella genres (`Rock`, `Pop`, `Electronic`) and closely related subgenres (`DoomMetal`/`DeathMetal`, `Techno`/`DrumNBass`) account for the majority of errors due to shared cover motifs."
      }
    ]
  },
  {
    "id": "image-future-directions",
    "title": "06 - Future Development Directions",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "markdown",
        "content": "* **Vision-Language Backbones (CLIP / SigLIP):** Album covers frequently rely on typography, artist/band names, and graphic design style. Replacing `vit_base_patch16_224` with a vision-language pretrained backbone such as `vit_base_patch16_clip_224.openai` or `SigLIP` in `timm` (using CLIP normalization `mean=[0.48145466, 0.4578275, 0.40821073]`, `std=[0.26862954, 0.26130258, 0.27577711]`) can better capture text-heavy and stylized artwork.\n* **OCR & Multimodal Fusion:** Extract album title, artist name, and cover text via OCR and fuse text embeddings with visual embeddings to disambiguate minimalist vinyl sleeves and portrait covers.\n* **Hierarchical / Multi-Label Classification:** Group visually overlapping subgenres (e.g., `Metal`, `Electronic/Bass`, `Rock/Folk`) into a two-stage or hierarchical taxonomy, or evaluate Top-$k$ / multi-label formulations to reflect real-world genre overlap.\n* **Test-Time Augmentation (TTA) & Larger Input Resolution:** Evaluate multi-crop TTA and higher input resolutions (e.g., `384x384`) to preserve fine typographic and illustrative details."
      }
    ]
  }
]
/**
 * Content for the Tabular project page, extracted from `asm_tabular.ipynb`.
 * Only notebook text, tables and figure outputs — no source code.
 */

export const pageTitle = "VIETNAM HOUSING PRICE PREDICTION"

export const problem =
  "This analysis describes the trends in Vietnamese house prices based on various criteria. It includes exploratory data analysis (EDA), data cleaning, and regression modeling to predict house's price trend to understand the factors influencing house prices in Vietnam."

export const dataset = {
  "Data source": "Vietnam housing dataset 2024",
  "url": "https://www.kaggle.com/datasets/nguyentiennhan/vietnam-housing-dataset-2024",
  "Dataset description": "This dataset contains information about various housing properties in Vietnam. It includes detailed attributes of each property, such as its location, physical characteristics, and legal and furnishing status, along with the price. This dataset can be useful for real estate analysis, price prediction models, and market trend analysis."
}

export const sections = [
  {
    "id": "tabular-eda",
    "title": "01 - EDA",
    "defaultOpen": true,
    "blocks": [
      {
        "type": "heading",
        "text": "01.1 - Overview of dataset",
        "level": 3
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Samples",
            "value": "30229"
          },
          {
            "label": "Features (columns)",
            "value": "12"
          },
          {
            "label": "Columns with missing values",
            "value": "9"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "  *   **Address:**\n      * Type: Text (string)\n      * Description: The complete address of the property, including details such as the project name, street, ward, district, and city/province.\n  *   **Area:**\n      * Type: Number (float64)\n      * Unit: Square meters\n      * Description: The total area of the property.\n  *   **Frontage:**\n      * Type: Number (float64)\n      * Unit: Meters\n      * Description: The width of the front side of the property.\n  *   **Access Road:**\n      * Type: Number (float64)\n      * Unit: Meters\n      * Description: The width of the road providing access to the property.\n  *   **House Direction:**\n      * Type: Categorical (string)\n      * Description: The cardinal direction the front of the house is facing.\n  *   **Balcony Direction:**\n      * Type: Categorical (string)\n      * Description: The cardinal direction the balcony is facing.\n  *   **Floors:**\n      * Type: Categorical (float64)\n      * Description: The total number of floors in the property.\n  *   **Bedrooms:**\n      * Type: Categorical (float64)\n      * Description: The number of bedrooms in the property.\n  *   **Bathrooms:**\n      * Type: Categorical (float64)\n      * Description: The number of bathrooms in the property.\n  *   **Legal Status:**\n      * Type: Categorical (string)\n      * Description: Indicates the legal status of the property.\n  *   **Furniture State:**\n      * Type: Categorical (string)\n      * Description: Indicates the state of furnishing in the property.\n  *   **Price (Target):**\n      * Type: Number (float64)\n      * Unit: Billions of Vietnam Dong (VNĐ)\n      * Description: The price of the property."
      },
      {
        "type": "markdown",
        "content": "The table below shows the first 10 rows of the dataset, providing a snapshot of the data structure and the types of values present in each column:"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Address"
          },
          {
            "key": "c2",
            "label": "Area",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Frontage",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Access Road",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "House direction"
          },
          {
            "key": "c6",
            "label": "Balcony direction"
          },
          {
            "key": "c7",
            "label": "Floors",
            "align": "right"
          },
          {
            "key": "c8",
            "label": "Bedrooms",
            "align": "right"
          },
          {
            "key": "c9",
            "label": "Bathrooms",
            "align": "right"
          },
          {
            "key": "c10",
            "label": "Legal status"
          },
          {
            "key": "c11",
            "label": "Furniture state"
          },
          {
            "key": "c12",
            "label": "Price",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "21318",
            "c1": "Đường 1A, Phường Bình Trị Đông B, Bình Tân, Hồ Chí Minh",
            "c2": "84.0",
            "c3": "13.0",
            "c4": "13.0",
            "c5": "Nam",
            "c6": "Nam",
            "c7": "1",
            "c8": "1",
            "c9": "1",
            "c10": "Have certificate",
            "c11": "<NA>",
            "c12": "8.4"
          },
          {
            "c0": "17863",
            "c1": "Đường  Phạm Huy Thông, Phường 7, Gò Vấp, Hồ Chí Minh",
            "c2": "80.0",
            "c3": "5.0",
            "c4": "10.0",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "3",
            "c8": "<NA>",
            "c9": "<NA>",
            "c10": "<NA>",
            "c11": "<NA>",
            "c12": "8.5"
          },
          {
            "c0": "17046",
            "c1": "Đường Quốc Lộ 13, Phường Hiệp Bình Phước, Thủ Đức, Hồ Chí Minh",
            "c2": "60.0",
            "c3": "4.0",
            "c4": "<NA>",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "4",
            "c8": "4",
            "c9": "6",
            "c10": "Have certificate",
            "c11": "Full",
            "c12": "7.55"
          },
          {
            "c0": "8436",
            "c1": "Đường  Phùng Chí Kiên, Phường Tân Quý, Tân Phú, Hồ Chí Minh",
            "c2": "48.0",
            "c3": "<NA>",
            "c4": "6.0",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "2",
            "c8": "3",
            "c9": "2",
            "c10": "Have certificate",
            "c11": "<NA>",
            "c12": "4.2"
          },
          {
            "c0": "19254",
            "c1": "Đường Phan Đình Phùng, Phường Tân Thành, Tân Phú, Hồ Chí Minh",
            "c2": "72.0",
            "c3": "<NA>",
            "c4": "<NA>",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "3",
            "c8": "<NA>",
            "c9": "<NA>",
            "c10": "Have certificate",
            "c11": "<NA>",
            "c12": "8.7"
          },
          {
            "c0": "2900",
            "c1": "12 ngõ 353/40, Đường An Dương Vương, Phường Phú Thượng, Tây Hồ, Hà Nội",
            "c2": "60.0",
            "c3": "5.0",
            "c4": "2.2",
            "c5": "Nam",
            "c6": "<NA>",
            "c7": "3",
            "c8": "4",
            "c9": "2",
            "c10": "<NA>",
            "c11": "Basic",
            "c12": "8.5"
          },
          {
            "c0": "4931",
            "c1": "Đường Phan Đình Giót, Phường La Khê, Hà Đông, Hà Nội",
            "c2": "45.0",
            "c3": "4.0",
            "c4": "7.0",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "4",
            "c8": "4",
            "c9": "3",
            "c10": "Have certificate",
            "c11": "Full",
            "c12": "6.1"
          },
          {
            "c0": "486",
            "c1": "Hẻm 308, Đường Huỳnh Tấn Phát, Phường Tân Thuận Tây, Quận 7, Hồ Chí Minh",
            "c2": "55.0",
            "c3": "<NA>",
            "c4": "<NA>",
            "c5": "Tây",
            "c6": "<NA>",
            "c7": "2",
            "c8": "3",
            "c9": "2",
            "c10": "Have certificate",
            "c11": "<NA>",
            "c12": "4.75"
          },
          {
            "c0": "21231",
            "c1": "Đường Kim Giang, Phường Đại Kim, Hoàng Mai, Hà Nội",
            "c2": "57.0",
            "c3": "<NA>",
            "c4": "<NA>",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "4",
            "c8": "4",
            "c9": "3",
            "c10": "Have certificate",
            "c11": "Full",
            "c12": "6.9"
          },
          {
            "c0": "1426",
            "c1": "Đường Hồ Văn Cống, Phường Tương Bình Hiệp, Thủ Dầu Một, Bình Dương",
            "c2": "129.0",
            "c3": "<NA>",
            "c4": "<NA>",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "<NA>",
            "c8": "<NA>",
            "c9": "<NA>",
            "c10": "Have certificate",
            "c11": "Full",
            "c12": "2.5"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.2 - Data quality check",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "1.   Check missing rate on each column\n2.   Check the relation of columns with each others\n3.   Check duplicates samples\n4.   Check anomalies value"
      },
      {
        "type": "heading",
        "text": "01.2.1 - Missing rate",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "The table shows missing values and missing rates per column. It has 9 over 12 columns have missing records:\n* Balcony direction and house direction have the most missing rate (over 70%). These columns have to remove (remove columns) because the over high missing can make model predicts wrong.\n* Frontage, access road and furniture state also have high missing rate but lower than balcony direction andd house direction (30-50%). These columns need more information to decide ways to resolve missing value.\n* Remain columns have middle missing rate (10-30%). These columns also need more information to decide ways to resolve missing value. However, initial assessment is removing missing samples (remove rows)."
      },
      {
        "type": "markdown",
        "content": "Total have missing rows collums: 9"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Total missing",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate missing (%)",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Balcony direction",
            "c1": "24983",
            "c2": "82.65"
          },
          {
            "c0": "House direction",
            "c1": "21239",
            "c2": "70.26"
          },
          {
            "c0": "Furniture state",
            "c1": "14119",
            "c2": "46.71"
          },
          {
            "c0": "Access Road",
            "c1": "13297",
            "c2": "43.99"
          },
          {
            "c0": "Frontage",
            "c1": "11564",
            "c2": "38.25"
          },
          {
            "c0": "Bathrooms",
            "c1": "7074",
            "c2": "23.40"
          },
          {
            "c0": "Bedrooms",
            "c1": "5162",
            "c2": "17.08"
          },
          {
            "c0": "Legal status",
            "c1": "4506",
            "c2": "14.91"
          },
          {
            "c0": "Floors",
            "c1": "3603",
            "c2": "11.92"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.2.2 - Check the relation of columns with each others",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "These charts show the relation of columns with each others. They shows that:\n* The correclation coefficient of bathrooms and bedrooms columns reaches 0.8, means strong linear correlation. Consequently, the two columns demonstrate a strong correlation in their missingness; the absence of a value in one column frequently coincides with the absence of a value in the other.\n* Same with bathrooms and bedrooms columns, house direction and balcony direction columns have correlation. Heatmap chart shows the correlation coefficient reaches 0.7, means moderate linear correlation. Consequently, the two columns demonstrate a correlation in their missingness; the absence of a value in one column frequently coincides with the absence of a value in the other.\n* Another relation has little lower correclation coefficient is the relation of access road and frontage. The correclation coefficient is 0.5, also means moderate linear correlation. Therefore, the two columns demonstrate a correlation in their missingness; the absence of a value in one column frequently coincides with the absence of a value in the other.\n\nConclusion, because bathrooms and bedrooms columns have co-occurrence missing trend, we can consider remove samples missing (rows) even they have the middle missing rate."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-01.png",
        "alt": "Matrix plot of missing values for the 12 columns of the housing dataset; white gaps mark missing entries and House direction and Balcony direction are mostly empty.",
        "caption": "Co-occurrence of Missing Values Chart (matrix)"
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-02.png",
        "alt": "Lower-triangle heatmap of the correlation between columns' missingness; Bathrooms and Bedrooms are the strongest pair (0.8), then House direction and Balcony direction (0.7).",
        "caption": "Co-occurrence of Missing Values Chart (correlation heatmap)"
      },
      {
        "type": "heading",
        "text": "01.2.3 - Check duplicates samples",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "This does not have duplicate samples. Therefore, do not need to solve this proplem."
      },
      {
        "type": "output",
        "content": "Number of full duplicates: 0\nRate full duplicates: 0.0"
      },
      {
        "type": "heading",
        "text": "01.2.4 - Check anomalies value",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "All number column values must be positive numbers so need check negative value in each columns.\nAll number columns do not have negative values. Therefore, do not need to solve this proplem."
      },
      {
        "type": "output",
        "content": "Number of negative rows in each positive collumns:"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "0",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Area",
            "c1": "0"
          },
          {
            "c0": "Frontage",
            "c1": "0"
          },
          {
            "c0": "Access Road",
            "c1": "0"
          },
          {
            "c0": "Floors",
            "c1": "0"
          },
          {
            "c0": "Bedrooms",
            "c1": "0"
          },
          {
            "c0": "Bathrooms",
            "c1": "0"
          },
          {
            "c0": "Price",
            "c1": "0"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.3 - Number columns: Price, Area, Frontage, Access Road",
        "level": 3
      },
      {
        "type": "heading",
        "text": "01.3.1 - Overview about number columns: Price, Area, Frontage, Access Road",
        "level": 4
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "mean",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "std",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "min",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "25%",
            "align": "right"
          },
          {
            "key": "c6",
            "label": "50%",
            "align": "right"
          },
          {
            "key": "c7",
            "label": "75%",
            "align": "right"
          },
          {
            "key": "c8",
            "label": "max",
            "align": "right"
          },
          {
            "key": "c9",
            "label": "IQR",
            "align": "right"
          },
          {
            "key": "c10",
            "label": "skew",
            "align": "right"
          },
          {
            "key": "c11",
            "label": "kurtosis",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Price",
            "c1": "30229.0",
            "c2": "5.87",
            "c3": "2.21",
            "c4": "1.0",
            "c5": "4.2",
            "c6": "5.9",
            "c7": "7.5",
            "c8": "11.5",
            "c9": "3.3",
            "c10": "-0.03",
            "c11": "-0.85"
          },
          {
            "c0": "Access Road",
            "c1": "16932.0",
            "c2": "7.85",
            "c3": "7.45",
            "c4": "1.0",
            "c5": "4.0",
            "c6": "6.0",
            "c7": "10.0",
            "c8": "85.0",
            "c9": "6.0",
            "c10": "3.74",
            "c11": "20.42"
          },
          {
            "c0": "Area",
            "c1": "30229.0",
            "c2": "68.5",
            "c3": "48.07",
            "c4": "3.1",
            "c5": "40.0",
            "c6": "56.0",
            "c7": "80.0",
            "c8": "595.0",
            "c9": "40.0",
            "c10": "3.89",
            "c11": "24.19"
          },
          {
            "c0": "Frontage",
            "c1": "18665.0",
            "c2": "5.36",
            "c3": "4.35",
            "c4": "1.0",
            "c5": "4.0",
            "c6": "4.5",
            "c7": "5.0",
            "c8": "77.0",
            "c9": "1.0",
            "c10": "8.09",
            "c11": "81.37"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "As shown in the charts below, real estate attributes do not conform to a strict normal distribution. Instead, they exhibit positive skewness as extreme outliers - such as luxury villas, penthouses, and upscale townships - inflate the mean relative to the median market price. Therefore, using quartiles to analyze data distribution is a much more sound approach. This table shows that the outliers rate is only in range from 3 to 7 percent."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Outliers",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Outliers rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Price",
            "c1": "0",
            "c2": "0.00"
          },
          {
            "c0": "Access Road",
            "c1": "1110",
            "c2": "3.67"
          },
          {
            "c0": "Area",
            "c1": "1636",
            "c2": "5.41"
          },
          {
            "c0": "Frontage",
            "c1": "2305",
            "c2": "7.63"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.3.2 - Price",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* **Distribution:** Fairly symmetrical and well-behaved. The mean (5.87) and median (5.9) are very close to each other.   \n* **Skew:** Close to 0 (-0.03), indicating that the Price variable has an almost symmetrical distribution without significant skewness.\n* **Kurtosis:** Slightly negative (-0.85), showing a somewhat flatter peak compared to a normal distribution.\n* **Spread:** Values range from 1.0 to 11.5, with 50% of the data falling between 4.2 and 7.5 (IQR = 3.3)."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-03.png",
        "alt": "Histogram with KDE curve of Price, rising to a broad peak around the middle of the range and tapering at both ends.",
        "caption": "Distribution (Hist + KDE) of Price"
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-04.png",
        "alt": "Horizontal box plot of Price with a centred median and no outlier points.",
        "caption": "Box Plot of Price"
      },
      {
        "type": "heading",
        "text": "01.3.3 - Access Road",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.3.3.1 - Access Road",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Distribution:** Also heavily right-skewed (skew = 3.74, kurtosis = 20.42).   \n* **Spread:** Most access roads are between $4$ and $10$ meters wide (25% to 75%) with a median of $6$ meters, though some properties sit along major boulevards or wide main roads up to $85.0$ meters across."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-05.png",
        "alt": "Histogram with KDE curve of Access Road width, heavily right-skewed with most roads narrow.",
        "caption": "Distribution (Hist + KDE) of Access Road"
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-06.png",
        "alt": "Horizontal box plot of Access Road width with a long tail of outliers to the right.",
        "caption": "Box Plot of Access Road"
      },
      {
        "type": "heading",
        "text": "01.3.3.2 - Relationship between Access Road and Price",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Visually, there is no strong upward linear trend in price as the access road gets wider across the entire plot. Even for narrow roads ($<$ 15-20 m), prices are spread evenly from around 1 billion up to 10 billion."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-07.png",
        "alt": "Scatter plot of Access Road width against Price showing no clear upward trend.",
        "caption": "Scatter Plot: Access Road vs Price"
      },
      {
        "type": "heading",
        "text": "01.3.4 - Area and Frontage",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.3.4.1 - Area",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Distribution:** Strongly right-skewed. The mean (68.5) is significantly higher than the median (56.0).   \n* **Skew:** High positive value (3.89), the majority of properties have an area under $80$ (75% of the data $\\le$ 80.0), while massive properties up to 595.0 pull the tail to the right.\n* **Kurtosis:** Very high (24.19), indicating the presence of numerous extreme outliers on the upper end of the area spectrum."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-08.png",
        "alt": "Histogram with KDE curve of Area, strongly right-skewed.",
        "caption": "Distribution (Hist + KDE) of Area"
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-09.png",
        "alt": "Horizontal box plot of Area with many outliers on the high end.",
        "caption": "Box Plot of Area"
      },
      {
        "type": "heading",
        "text": "01.3.4.2 - Frontage",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Distribution:** Extremely right-skewed. The median is only 4.5, yet the max value reaches up to $77.0$.   \n* **Skew (8.09) & Kurtosis (81.37):** Exceptionally high. This shows that most houses have narrow frontages (commonly between 4 and 5 meters), while a small fraction have ultra-wide frontages (such as commercial townhouses or corner villas), creating extreme outliers.   "
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-10.png",
        "alt": "Histogram with KDE curve of Frontage, with a sharp peak at small values and a very long right tail.",
        "caption": "Distribution (Hist + KDE) of Frontage"
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-11.png",
        "alt": "Horizontal box plot of Frontage with a narrow box and many outliers to the right.",
        "caption": "Box Plot of Frontage"
      },
      {
        "type": "heading",
        "text": "01.3.4.3 - Relationship between Area and Frontage",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Following National Standard TCVN 9411:2012 of Vietnam government ([Tiêu chuẩn quốc gia TCVN 9411:2012](https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/tieu-chuan-quoc-gia-tcvn-9411-2012-nha-o-lien-ke-tieu-chuan-thiet-ke-6278.html)):\n\n\n*   With a standard new house:  Area must be at least $45 \\text{ m}^2$, the frontage must be at least $4.5 \\text{ m}$.\n*   With a standart old house: If area has range from $30 \\text{ m}^2$ to $40 \\text{ m}^2$, the frontage must be at least $3.0 \\text{ m}$.\n\nTherefore, the minimum standard area and frontage must be $30 \\text{ m}^2$ and $3.0 \\text{ m}$, respectively. Accordingly, the permissible aspect ratio ranges from approximately 1:1 to 1:10. If they are out of this range, they are outliers.\nArea and frontage have only 0-4% anomalies."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Attributes"
          },
          {
            "key": "c2",
            "label": "Total",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "Area",
            "c2": "1147",
            "c3": "3.79"
          },
          {
            "c0": "1",
            "c1": "Frontage",
            "c2": "95",
            "c3": "0.31"
          },
          {
            "c0": "2",
            "c1": "Ratio",
            "c2": "1053",
            "c3": "3.48"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.3.4.4 - Relationship between Area and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Looking at the entire dataset, the data points form a rectangular or trapezoidal block spanning almost the full range from 1 to 10 billion VND, rather than a narrow diagonal band. This is primarily driven by the strong influence of location (Address) and property type: a 40 m² property in a central district can still reach 9-10 billion VND, whereas a 300-500 m² plot in suburban areas may only be priced at 2-4 billion VND."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-12.png",
        "alt": "Scatter plot of Area against Price forming a wide block rather than a narrow diagonal band.",
        "caption": "Scatter Plot: Area vs Price"
      },
      {
        "type": "heading",
        "text": "01.3.4.5 - Relationship between Frontage and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Overall linear correlation is weak, though the price floor tends to edge upward for wider frontages:\n* In the large-frontage range (Frontage > 25-30 m, up to ~75 m), point density is much sparser, but low-priced listings (~1-2 billion VND) appear less frequently than in the narrow-frontage band; most scatter between ~2.5 and 10 billion VND (aside from a few outliers, such as ~65-75 m frontages priced at only ~1.5 billion VND).\n* A wider frontage does not strictly translate into proportionally higher prices, as valuation still heavily depends on location (Address), total area (Area), depth/alley vs. street-front access, and property type."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-13.png",
        "alt": "Scatter plot of Frontage against Price; points are dense at narrow frontages and sparse at wide ones.",
        "caption": "Scatter Plot: Frontage vs Price"
      },
      {
        "type": "heading",
        "text": "01.4 - Categorical columns: Floors, Bedrooms, Bathrooms, House direction, Balcony direction, Furniture status, Legal status",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "Overall, the categorical columns are fairly clean, with missing values being the main issue rather than typos or inconsistent labels. For more details, please refer to the section-by-section analysis below."
      },
      {
        "type": "heading",
        "text": "01.4.1 - Floors",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.1.1 - Floors",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Following Circular No. 06/2021/TT-BXD of Vietnam government ([Thông tư 06/2021/TT-BXD](https://luatvietnam.vn/dat-dai-nha-o/phan-loai-nha-o-1-2-3-4-567-34781-article.html)):\n* Grade IV house: 1 floor\n* Grade III house: 2-7 floors\n* Grade II house: 8-24 floors\n* Grade I house: 25-50 floors\n\nMost values in the Floors column fall within the 1-7 floor range, which aligns well with reality, as residential houses are typically Grade IV or Grade III. Only 5 samples exceed this range, so they can be removed before model training."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Floors"
          },
          {
            "key": "c2",
            "label": "Total",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "0",
            "c2": "0"
          },
          {
            "c0": "1",
            "c1": "1",
            "c2": "1920"
          },
          {
            "c0": "2",
            "c1": "2-7",
            "c2": "24701"
          },
          {
            "c0": "3",
            "c1": "8-24",
            "c2": "5"
          },
          {
            "c0": "4",
            "c1": "25-50",
            "c2": "0"
          },
          {
            "c0": "5",
            "c1": "> 50",
            "c2": "0"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-14.png",
        "alt": "Bar chart of house counts by Floors category; the 2-7 floors bar (24,701) dwarfs the 1-floor bar (1,920).",
        "caption": "Bar Chart of Floors"
      },
      {
        "type": "heading",
        "text": "01.4.1.2 - Relationship between Floors and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Median prices rise steadily from ~4.4 billion VND (1 floor), ~4.6 billion VND (2 floors), ~5.9 billion VND (3 floors), ~6.5 billion VND (4 floors), ~6.4–6.5 billion VND (5 floors), and ~7.5 billion VND (6 floors), peaking at ~9.2 billion VND (7 floors). This reflects the fact that multi-story townhouses and buildings generally offer greater total floor area and higher valuation.\n\nThe min-to-max range (whisker span) stretches from roughly 1-1.7 billion VND up to 10-11 billion VND, indicating that even 1-to-5-story properties vary substantially in price depending on location (Address) and Area."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-15.png",
        "alt": "Box plots of Price for each number of floors; the median rises from 1 floor to 7 floors.",
        "caption": "Distribution of Price by Floors"
      },
      {
        "type": "heading",
        "text": "01.4.2 - Bedrooms",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.2.1 - Bedrooms",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "There is no official standard for classifying houses by the number of rooms. Therefore, based on practical reality, they can be categorized as follows:\n* 1 room (Studio house): Typically compact living spaces or studio apartments.\n* 2-3 rooms: Generally includes Grade IV and 2-3 floors Grade III houses and standard apartments.\n* 4-7 rooms: Assuming one room per floor for 4-7 floors Grade III houses.\n* 7 or more rooms: Usually refers to multi-story houses, townhouses, or villas.\n\nMost values are in range of Grade III house, means it suitable with floors attribute are analyze above."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Bedrooms"
          },
          {
            "key": "c2",
            "label": "Total",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "1",
            "c2": "684"
          },
          {
            "c0": "1",
            "c1": "2-3",
            "c2": "12831"
          },
          {
            "c0": "2",
            "c1": "4-7",
            "c2": "11145"
          },
          {
            "c0": "3",
            "c1": "> 7",
            "c2": "407"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-16.png",
        "alt": "Pie chart of Bedrooms categories: 2-3 rooms 51.2%, 4-7 rooms 44.5%, 1 room 2.7%, more than 7 rooms 1.6%.",
        "caption": "Pie Chart of Bedrooms"
      },
      {
        "type": "heading",
        "text": "01.4.2.2 - Relationship between Bedrooms and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The median price dips slightly from ~4.5 billion VND (1 bedroom) to ~4.0 billion VND (2 bedrooms), then climbs steadily through ~5.2 billion VND (3 bedrooms), ~6.5 billion VND (4 bedrooms), and ~7.1 billion VND (5 bedrooms), reaching ~7.5 billion VND at 6 bedrooms.\n\nLow-price outliers (~1.2-3.0 billion VND) in high-bedroom groups (5-9): Numerous outliers appear below the lower whisker across the 5-, 6-, 7-, 8-, and 9-bedroom groups—typically older properties, subdivided/room-rental units, properties farther from the city center."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-17.png",
        "alt": "Box plots of Price for 1 to 9 bedrooms; medians dip slightly at 2 bedrooms and then climb.",
        "caption": "Distribution of Price by Bedrooms"
      },
      {
        "type": "heading",
        "text": "01.4.3 - Bathrooms",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.3.1 - Bathrooms",
        "level": 5
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Bathrooms"
          },
          {
            "key": "c2",
            "label": "Total",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "1",
            "c2": "1634"
          },
          {
            "c0": "1",
            "c1": "2-3",
            "c2": "11452"
          },
          {
            "c0": "2",
            "c1": "4-7",
            "c2": "9782"
          },
          {
            "c0": "3",
            "c1": "> 7",
            "c2": "287"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-18.png",
        "alt": "Pie chart of Bathrooms categories: 2-3 bathrooms 49.5%, 4-7 bathrooms 42.2%, 1 bathroom 7.1%, more than 7 bathrooms 1.2%.",
        "caption": "Pie Chart of Bathrooms"
      },
      {
        "type": "heading",
        "text": "01.4.3.2 - Relationship between Bathrooms and Price",
        "level": 5
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-19.png",
        "alt": "Box plots of Price for 1 to 9 bathrooms; medians generally increase with the number of bathrooms.",
        "caption": "Distribution of Price by Bathrooms"
      },
      {
        "type": "heading",
        "text": "01.4.4 - House direction",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.4.1 - House direction",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "As mentioned above, House direction has over 70% missing values. However,Southeast is the most common direction among the valid entries (1,916 records), is higher than the following categories such as Northeast (1,180 records) and Southwest (1,152 records). This aligns well with the realities of the Vietnamese real estate market, as Southeast-facing properties are typically cooler, receive better airflow, and are highly favored by homebuyers."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "House direction"
          },
          {
            "key": "c2",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "<NA>",
            "c2": "21239",
            "c3": "0.703"
          },
          {
            "c0": "1",
            "c1": "Đông - Nam",
            "c2": "1916",
            "c3": "0.063"
          },
          {
            "c0": "2",
            "c1": "Đông - Bắc",
            "c2": "1180",
            "c3": "0.039"
          },
          {
            "c0": "3",
            "c1": "Tây - Nam",
            "c2": "1152",
            "c3": "0.038"
          },
          {
            "c0": "4",
            "c1": "Tây - Bắc",
            "c2": "1125",
            "c3": "0.037"
          },
          {
            "c0": "5",
            "c1": "Nam",
            "c2": "1042",
            "c3": "0.034"
          },
          {
            "c0": "6",
            "c1": "Đông",
            "c2": "952",
            "c3": "0.031"
          },
          {
            "c0": "7",
            "c1": "Bắc",
            "c2": "832",
            "c3": "0.028"
          },
          {
            "c0": "8",
            "c1": "Tây",
            "c2": "791",
            "c3": "0.026"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-20.png",
        "alt": "Pie chart of House direction among valid entries; Đông - Nam is the largest slice at 21.3%.",
        "caption": "Pie Chart of House direction"
      },
      {
        "type": "heading",
        "text": "01.4.4.2 - Relationship between House direction and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Median prices across relatively uniform orientations. This indicates that property orientation introduces only minor variation and is not a dominant pricing driver."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-21.png",
        "alt": "Box plots of Price for each House direction with similar medians across directions.",
        "caption": "Distribution of Price by House direction"
      },
      {
        "type": "heading",
        "text": "01.4.5 - Balcony direction",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.5.1 - Balcony direction",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Similarly, Balcony direction also suffers from a very high rate of missing values (over 80%). As analyzed earlier, there is a strong alignment between House direction and Balcony direction, showing a clear consensus in buyer preferences—with Southeast leading the chart and West ranking lowest."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "Balcony direction"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "<NA>",
            "c1": "24983",
            "c2": "0.826"
          },
          {
            "c0": "Đông - Nam",
            "c1": "1087",
            "c2": "0.036"
          },
          {
            "c0": "Nam",
            "c1": "701",
            "c2": "0.023"
          },
          {
            "c0": "Đông - Bắc",
            "c1": "670",
            "c2": "0.022"
          },
          {
            "c0": "Tây - Nam",
            "c1": "646",
            "c2": "0.021"
          },
          {
            "c0": "Tây - Bắc",
            "c1": "640",
            "c2": "0.021"
          },
          {
            "c0": "Đông",
            "c1": "577",
            "c2": "0.019"
          },
          {
            "c0": "Bắc",
            "c1": "474",
            "c2": "0.016"
          },
          {
            "c0": "Tây",
            "c1": "451",
            "c2": "0.015"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-22.png",
        "alt": "Pie chart of Balcony direction among valid entries; Đông - Nam is the largest slice at 20.7%.",
        "caption": "Pie Chart of Balcony direction"
      },
      {
        "type": "heading",
        "text": "01.4.5.2 - Relationship between Balcony direction and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Similar to house direction, balcony direction also exhibits relatively uniform median prices across all orientations. This further confirms that directional orientation introduces only minor variation and is not a dominant pricing driver. Given this weak impact combined with a high missing rate, we will apply dimension reduction for 2 these columns before training the model."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-23.png",
        "alt": "Box plots of Price for each Balcony direction with similar medians across directions.",
        "caption": "Distribution of Price by Balcony direction"
      },
      {
        "type": "heading",
        "text": "01.4.6 - Legal status",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.6.1 - Legal status",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Unlike directional features, Legal status has a relatively low missing rate of 14.9%. Among all listings, properties with a land/house ownership certificate (Have certificate) overwhelmingly dominate at 82.0% (24,774 records), reflecting strong market preference for legally secure, ready-to-transfer real estate. Meanwhile, Sale contract accounts for only 3.1%, typically representing newly handed-over apartments or off-plan project units awaiting official certificates.\n\nTo maintain linguistic consistency across the dataset — where other categorical features such as House direction and Address are recorded in Vietnamese — we will normalize the Legal status values during preprocessing by mapping \"Have certificate\" to \"Đã có sổ\" and \"Sale contract\" to \"Hợp đồng mua bán\"."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "Legal status"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Have certificate",
            "c1": "24774",
            "c2": "0.82"
          },
          {
            "c0": "<NA>",
            "c1": "4506",
            "c2": "0.149"
          },
          {
            "c0": "Sale contract",
            "c1": "949",
            "c2": "0.031"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-24.png",
        "alt": "Pie chart of Legal status: Have certificate 96.3% (24,774) and Sale contract 3.7% (949).",
        "caption": "Pie Chart of Legal status"
      },
      {
        "type": "heading",
        "text": "01.4.6.2 - Relationship between Legal status and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The median price for Have certificate sits at around ~5.85 billion VND, while Sale contract is only marginally higher at ~6.1 billion VND. Overall, this difference is negligible.\n\nThe fact that Sale contract shows a comparable (or even slightly higher) median than Have certificate is typically because sale-contract listings are heavily concentrated in newly handed-over apartments or commercial townhouses within the mid-to-high-end segments, whereas Have certificate spans a much broader spectrum—from lower-priced narrow-alley houses to central townhouses."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-25.png",
        "alt": "Box plots of Price for Have certificate and Sale contract with nearly equal medians.",
        "caption": "Distribution of Price by Legal status"
      },
      {
        "type": "heading",
        "text": "01.4.7 - Furniture state",
        "level": 4
      },
      {
        "type": "heading",
        "text": "01.4.7.1 - Furniture state",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Furniture state has a missing rate of 46.7% (14,119 records) — lower than the directional features, yet higher than Legal status. Among valid entries, Full accounts for 35.0% of all records, nearly double Basic at 18.3%. This indicates that a large share of listed properties with furniture details are move-in ready with full furnishings.\n\nSame with Legal status, we will normalize by mapping \"Full\" to \"Đầy đủ nội thất\" and \"Basic\" to \"Chỉ có nội thất căn bản\"."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "Furniture state"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "<NA>",
            "c1": "14119",
            "c2": "0.467"
          },
          {
            "c0": "Full",
            "c1": "10591",
            "c2": "0.35"
          },
          {
            "c0": "Basic",
            "c1": "5519",
            "c2": "0.183"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-26.png",
        "alt": "Pie chart of Furniture state: Full 65.7% (10,591) and Basic 34.3% (5,519).",
        "caption": "Pie Chart of Furniture state"
      },
      {
        "type": "heading",
        "text": "01.4.7.2 - Relationship between Furniture state and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The Furniture state factor has a clear impact on Price — having Full furnishings raises the entire typical price range by about 1.1 to 1.2 units higher than Basic.\nAlthough Full has a higher median price, the price range from 4.6 to 6.9 still overlaps heavily between the two groups. This indicates that beyond furniture, prices are also driven by other important variables."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-27.png",
        "alt": "Box plots of Price for Full and Basic furniture state; the Full group sits higher.",
        "caption": "Distribution of Price by Furniture state"
      },
      {
        "type": "heading",
        "text": "01.5 - Text Columns: Address",
        "level": 3
      },
      {
        "type": "heading",
        "text": "01.5.1 - Overview",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "There are projects that contain multiple apartments. Since the string-format Address—which combines the project name, street, ward, district, and province—does not clearly reflect the geographical distribution ratio, we will split it into four separate columns: detail_address, ward, district, and province to gain a clearer perspective."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "Address"
          },
          {
            "key": "c1",
            "label": "count"
          },
          {
            "key": "c2",
            "label": "Rate"
          }
        ],
        "rows": [
          {
            "c0": "Dự án The Empire - Vinhomes Ocean Park 2, Xã Long Hưng, Văn Giang, Hưng Yên",
            "c1": "187",
            "c2": "0.006"
          },
          {
            "c0": "Dự án The Crown - Vinhomes Ocean Park 3, Xã Nghĩa Trụ, Văn Giang, Hưng Yên",
            "c1": "129",
            "c2": "0.004"
          },
          {
            "c0": "Đường Trương Định, Phường Trương Định, Hai Bà Trưng, Hà Nội",
            "c1": "84",
            "c2": "0.003"
          },
          {
            "c0": "Đường Ngọc Thụy, Phường Ngọc Thụy, Long Biên, Hà Nội",
            "c1": "77",
            "c2": "0.003"
          },
          {
            "c0": "Đường Minh Khai, Phường Minh Khai, Hai Bà Trưng, Hà Nội",
            "c1": "74",
            "c2": "0.002"
          },
          {
            "c0": "...",
            "c1": "...",
            "c2": "..."
          },
          {
            "c0": "Phố Nguyễn Huy Tự, Phường Hòa Minh,Quận Liên Chiểu, Đà Nẵng",
            "c1": "1",
            "c2": "0.0"
          },
          {
            "c0": "Số nhà 14E, Tổ 1, Xóm Chung, Phố Phụng Pháp, Phường Đằng Giang, Ngô Quyền, Hải Phòng",
            "c1": "1",
            "c2": "0.0"
          },
          {
            "c0": "210, Đường Đội Cấn, Phường Đội Cấn, Ba Đình, Hà Nội",
            "c1": "1",
            "c2": "0.0"
          },
          {
            "c0": "Ngõ 179, Đường Vĩnh Hưng, Phường Vĩnh Hưng, Hoàng Mai, Hà Nội",
            "c1": "1",
            "c2": "0.0"
          },
          {
            "c0": "64 ngõ 279, Đường Đội Cấn, Phường Liễu Giai, Ba Đình, Hà Nội",
            "c1": "1",
            "c2": "0.0"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.5.2 - Normalize and split Address",
        "level": 4
      },
      {
        "type": "output",
        "content": "Total unique provinces:  74\n['hung yen' 'ho chi minh' 'ha noi' 'quang ninh' 'binh duong' 'phu tho'\n 'hai duong' 'long an' 'kien giang' 'binh thuan' 'hai phong' 'ha nam'\n 'ba ria vung tau' 'ho chi minh gia 2ty380' 'dak lak' 'bac ninh'\n 'thanh hoa' 'khanh hoa' 'da nang' 'thai nguyen' 'quang tri' 'dong nai'\n 'tuyen quang' 'ninh thuan' 'nghe an' 'can tho' 'thai binh' 'bac giang'\n 'lam dong' 'tra vinh' 'binh phuoc' 'quang nam' 'hoa binh'\n 'thua thien hue' 'son la' 'binh dinh' 'vinh phuc' 'tay ninh' 'tien giang'\n 'ha tinh' 'lang son' 'lao cai' 'dien bien' 'gia lai' 'duong so 11'\n 'phu yen' 'ben tre' 'binh thanh' 'an giang' 'tphcm'\n 'phong cong chung nguyen thi thanh' 'quang ngai' 'ha giang' 'hn'\n 'nam dinh' 'soc trang' 'ninh binh' 'yen bai' 'ca mau' 'bac lieu'\n 'chinh chu pho duc chinh khu ba chieu - trung tam binh thanh gia cuc tot'\n 'hcm' 'gia 6ty' 'binh duong (gan cafe xom vang 2)' 'vinh long'\n 'dong thap' 'hau giang' 'quang binh' '' 'nam tu liem' 'quan 8' 'kon tum'\n 'cam ranh' 'quang ninh (nga 3 duong hon gai cu)']\n==================\nTotal unique districts:  267\n['van giang' 'go vap' 'thuong tin' 'van don' 'tan uyen' 'binh thanh'\n 'thanh thuy' 'thuan an' 'tay ho' 'thu duc' 'cau giay' 'thach that'\n 'yen my' 'nam tu liem' 'hoai duc' 'ha dong' 'quan 9' 'kinh mon'\n 'chuong my' 'ben luc' 'phu nhuan' 'quan 12' 'rach gia' 'bac tu liem'\n 'ba dinh' 'phan thiet' 'an duong' 'dong da' 'me linh' 'thanh xuan'\n 'quan 8' 'phu ly' 'phu my' 'tan binh' 'binh chanh' 'long bien'\n 'can giuoc' 'binh tan' 'hoang mai' 'quan 6' 'quan 3' 'quan 10' 'tan phu'\n 'hai ba trung' 'buon ma thuot' 'thanh tri' 'quan 7' 'tan an' 'tu son'\n 'thanh hoa' 'nha trang' 'ngu hanh son' 'pho yen' 'kien an' 'dong anh'\n 'dong ha' 'nha be' 'viet tri' 'hoc mon' 'thanh khe' 'hai chau'\n 'trang bom' 'cam pha' 'cam le' 'quan 1' 'di an' 'quan 4' 'long dien'\n 'quoc oai' 'bien hoa' 'nhon trach' 'quan 2' 'lien chieu' 'thu thua'\n 'vung tau' 'thuy nguyen' 'phu quoc' 'thu dau mot' 'kim bang' 'sam son'\n 'gia lam' 'hong bang' 'tien du' 'son duong' 'phan rang - thap cham'\n 'vinh' 'ngo quyen' 'mong cai' 'cai rang' 'thai binh' 'ha long' 'le chan'\n 'viet yen' 'thanh oai' 'hoan kiem' 'da lat' 'tra vinh' 'hai an'\n 'long thanh' 'duc hoa' 'vinh cuu' 'chau duc' 'son tra' 'dong xoai'\n 'bau bang' 'cam ranh' 'hoi an' 'luong son' 'hue' 'bao lam' 'moc chau'\n 'quy nhon' 'don duong' 'ben cat' 'dat do' 'hoang hoa' 'son tay' 'quan 11'\n 'quan 5' 'long khanh' 'phu cat' 'phuc yen' 'ninh kieu' 'cu chi'\n 'thai nguyen' 'duong minh chau' 'ba ria' 'my tho' 'cho gao' 'lang giang'\n 'thach ha' 'hai duong' 'hoa vang' 'la gi' 'an nhon' 'ninh hoa' \"cu m'gar\"\n 'lang son' 'hoa binh' 'dien khanh' 'xuyen moc' 'sa pa' 'di linh'\n 'duc trong' 'chi linh' 'lao cai' 'dan phuong' 'cam lam' 'do son'\n 'dien bien phu' 'plei ku' 'nui thanh' 'ung hoa' 'bac ninh' 'go dau'\n 'ha tien' 'viet hung' 'binh thuy' 'can duoc' 'hoa thanh' 'an lao'\n 'xuan loc' 'None' 'bao loc' 'uong bi' 'yen lac' 'vinh yen' 'chau thanh'\n 'dong hoa' 'soc son' 'ben tre' 'duong kinh' 'phuong 5' 'hoai nhon'\n 'long xuyen' 'song cau' 'tam ky' 'ia grai' 'van lam' 'tay ninh'\n 'yen phong' 'phu tho' 'lam ha' 'ha hoa' 'tam dao' 'trang bang' 'dien ban'\n 'dao phu quy' 'phu xuyen' 'quang ngai' 'kim boi' 'ha giang' 'mai son'\n 'nghi xuan' 'yen dung' 'bac giang' 'phu giao' 'tuy hoa' 'chu pah'\n 'hiep hoa' 'giao thuy' 'my hao' 'cho lach' 'thanh liem' 'dong son'\n 'huong tra' 'ba vi' 'luc ngan' 'tan tru' 'soc trang' 'kim son' 'yen bai'\n 'nam dinh' 'ninh binh' 'thong nhat' 'ca mau' 'vinh loi' 'thai hoa'\n 'cu kuin' 'huong thuy' 'tanh linh' 'cai lay' 'bac lieu' 'chau doc'\n 'thuan thanh' 'can gio' 'hcm' 'ly son' 'tran van thoi' 'vinh bao'\n 'khoai chau' 'binh xuyen' 'vinh long' 'sa dec' 'phung hiep' 'thach thanh'\n 'cao lanh' 'thai thuy' 'song cong' 'ham thuan nam' 'van ninh'\n 'vinh tuong' 'binh minh' 'long ho' 'quang trach' 'dong hung' 'go cong'\n 'nghia lo' 'bu dang' 'dinh quan' 'lac thuy' 'nghia hung' 'duy xuyen'\n 'dai mo' 'phuong 3' 'kontum' 'chon thanh' 'phong dien' 'kien thuy'\n 'cam nghia' 'ninh hai' 'thanh mien' 'binh hung hoa  tan' 'tan thanh'\n 'thuan nam' 'bien' 'ea kar']\n==================\nTotal unique wards:  1193\n['long hung' 'nghia tru' 'phuong 11' ... 'duc hoa thuong' 'huong mai'\n 'xuan tao']"
      },
      {
        "type": "heading",
        "text": "01.5.3 - Normalize province",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Based on our exploratory observations, normalizing the province field - alongside the district fields for Vietnam's two primary metropolises, Ho Chi Minh City and Hanoi - yields a sufficiently clean and structured dataset for spatial EDA. Thus, we limited our normalization scope to these fields.\n\nThe following erroneous values were found:\n1.  **Abbreviations and redundant information:**\n  * 'hcm', 'tphcm', 'hn'\n  * 'ho chi minh gia 2ty380', 'quang ninh (nga 3 duong hon gai cu)', 'binh duong (gan cafe xom vang 2)'\n2.  **Missing province:**\n  * 'binh thanh', 'nam tu liem', 'quan 8', 'cam ranh'\n3.  **Other errors:**\n  * 'duong so 11', 'phong cong chung nguyen thi thanh', 'gia 6ty'\n  * 'chinh chu pho duc chinh khu ba chieu - trung tam binh thanh gia cuc tot'\n  * '' (empty string)"
      },
      {
        "type": "heading",
        "text": "01.5.3.1 - Abbreviations and redundant information",
        "level": 5
      },
      {
        "type": "heading",
        "text": "01.5.3.2 - Missing province",
        "level": 5
      },
      {
        "type": "output",
        "content": "7823    duong tran binh trong, phuong 5, quan binh thanh\nName: Address, dtype: object\n24703    duong au duong lan, phuong 3, quan 8\nName: Address, dtype: object\n24379    duong quang tien, phuong dai mo, quan nam tu liem\nName: Address, dtype: object\n26481    to dan pho nghia an, duong nghia phu, phuong cam nghia, tp. cam ranh\nName: Address, dtype: object"
      },
      {
        "type": "heading",
        "text": "01.5.3.1 - Other errors",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "For samples containing complete address information but redundant, irrelevant text that causes formatting issues, we extract the accurate address. Meanwhile, addresses that are missing too much information or are corrupted are treated as outliers. Since only a very small number of samples exhibit this issue, we convert them into empty strings so they can be filtered out before model training."
      },
      {
        "type": "output",
        "content": "6055    duong so 11\nName: Address, dtype: object\n9588    phong cong chung nguyen thi thanh\nName: Address, dtype: object\n13169    ban nha chinh chu pho duc chinh khu ba chieu - trung tam binh thanh gia cuc tot\nName: Address, dtype: object\n15299    ban nha huynh van nghe, phuong 12, go vap, hcm, gia 6ty\nName: Address, dtype: object\n22193    duong truong dinh, phuong truong dinh, hai ba trung,\nName: Address, dtype: object"
      },
      {
        "type": "heading",
        "text": "01.5.4 - Normalize Ho Chi Minh city and Hanoi's districts",
        "level": 4
      },
      {
        "type": "output",
        "content": "['go vap' 'binh thanh' 'thu duc' 'quan 9' 'phu nhuan' 'quan 12' 'quan 8'\n 'tan binh' 'binh chanh' 'binh tan' 'quan 6' 'quan 3' 'quan 10' 'tan phu'\n 'quan 7' 'nha be' 'hoc mon' 'quan 1' 'quan 4' 'quan 2' 'quan 11' 'quan 5'\n 'cu chi' 'can gio' 'binh hung hoa  tan']\n['thuong tin' 'tay ho' 'cau giay' 'thach that' 'nam tu liem' 'hoai duc'\n 'ha dong' 'chuong my' 'bac tu liem' 'ba dinh' 'dong da' 'me linh'\n 'thanh xuan' 'long bien' 'hoang mai' 'hai ba trung' 'thanh tri'\n 'dong anh' 'quoc oai' 'gia lam' 'thanh oai' 'hoan kiem' 'son tay'\n 'dan phuong' 'ung hoa' 'viet hung' 'soc son' 'phu xuyen' 'ba vi']"
      },
      {
        "type": "output",
        "content": "27463    duong le van quoi, phuong binh hung hoa  tan, ho chi minh\nName: Address, dtype: object"
      },
      {
        "type": "output",
        "content": "5428    duong vu duc than, phuong viet hung, ha noi\nName: Address, dtype: object"
      },
      {
        "type": "heading",
        "text": "01.5.4 - EDA",
        "level": 4
      },
      {
        "type": "output",
        "content": "Total unique provinces:  60\n['hung yen' 'ho chi minh' 'ha noi' 'quang ninh' 'binh duong' 'phu tho'\n 'hai duong' 'long an' 'kien giang' 'binh thuan' 'hai phong' 'ha nam'\n 'ba ria vung tau' 'dak lak' 'bac ninh' 'thanh hoa' 'khanh hoa' 'da nang'\n 'thai nguyen' 'quang tri' 'dong nai' 'tuyen quang' 'ninh thuan' 'nghe an'\n 'can tho' 'thai binh' 'bac giang' 'lam dong' 'tra vinh' 'binh phuoc'\n 'quang nam' 'hoa binh' 'thua thien hue' 'son la' 'binh dinh' 'vinh phuc'\n 'tay ninh' 'tien giang' 'ha tinh' 'lang son' 'lao cai' 'dien bien'\n 'gia lai' '' 'phu yen' 'ben tre' 'an giang' 'quang ngai' 'ha giang'\n 'nam dinh' 'soc trang' 'ninh binh' 'yen bai' 'ca mau' 'bac lieu'\n 'vinh long' 'dong thap' 'hau giang' 'quang binh' 'kon tum']\n==================\nTotal unique districts:  260\n['van giang' 'go vap' 'thuong tin' 'van don' 'tan uyen' 'binh thanh'\n 'thanh thuy' 'thuan an' 'tay ho' 'thu duc' 'cau giay' 'thach that'\n 'yen my' 'nam tu liem' 'hoai duc' 'ha dong' 'quan 9' 'kinh mon'\n 'chuong my' 'ben luc' 'phu nhuan' 'quan 12' 'rach gia' 'bac tu liem'\n 'ba dinh' 'phan thiet' 'an duong' 'dong da' 'me linh' 'thanh xuan'\n 'quan 8' 'phu ly' 'phu my' 'tan binh' 'binh chanh' 'long bien'\n 'can giuoc' 'binh tan' 'hoang mai' 'quan 6' 'quan 3' 'quan 10' 'tan phu'\n 'hai ba trung' 'buon ma thuot' 'thanh tri' 'quan 7' 'tan an' 'tu son'\n 'thanh hoa' 'nha trang' 'ngu hanh son' 'pho yen' 'kien an' 'dong anh'\n 'dong ha' 'nha be' 'viet tri' 'hoc mon' 'thanh khe' 'hai chau'\n 'trang bom' 'cam pha' 'cam le' 'quan 1' 'di an' 'quan 4' 'long dien'\n 'quoc oai' 'bien hoa' 'nhon trach' 'quan 2' 'lien chieu' 'thu thua'\n 'vung tau' 'thuy nguyen' 'phu quoc' 'thu dau mot' 'kim bang' 'sam son'\n 'gia lam' 'hong bang' 'tien du' 'son duong' 'phan rang - thap cham'\n 'vinh' 'ngo quyen' 'mong cai' 'cai rang' 'thai binh' 'ha long' 'le chan'\n 'viet yen' 'thanh oai' 'hoan kiem' 'da lat' 'tra vinh' 'hai an'\n 'long thanh' 'duc hoa' 'vinh cuu' 'chau duc' 'son tra' 'dong xoai'\n 'bau bang' 'cam ranh' 'hoi an' 'luong son' 'hue' 'bao lam' 'moc chau'\n 'quy nhon' 'don duong' 'ben cat' 'dat do' 'hoang hoa' 'son tay' 'quan 11'\n 'quan 5' 'long khanh' 'phu cat' 'phuc yen' 'ninh kieu' 'cu chi'\n 'thai nguyen' 'duong minh chau' 'ba ria' 'my tho' 'cho gao' 'lang giang'\n 'thach ha' 'hai duong' 'hoa vang' 'la gi' 'an nhon' 'ninh hoa' \"cu m'gar\"\n 'lang son' 'hoa binh' 'dien khanh' 'xuyen moc' 'sa pa' 'di linh'\n 'duc trong' 'chi linh' 'lao cai' 'dan phuong' 'cam lam' 'do son'\n 'dien bien phu' 'plei ku' 'nui thanh' 'ung hoa' 'bac ninh' 'go dau'\n 'ha tien' 'binh thuy' 'can duoc' 'hoa thanh' 'an lao' 'xuan loc' 'None'\n 'bao loc' 'uong bi' 'yen lac' 'vinh yen' 'chau thanh' 'dong hoa'\n 'soc son' 'ben tre' 'duong kinh' 'hoai nhon' 'long xuyen' 'song cau'\n 'tam ky' 'ia grai' 'van lam' 'tay ninh' 'yen phong' 'phu tho' 'lam ha'\n 'ha hoa' 'tam dao' 'trang bang' 'dien ban' 'dao phu quy' 'phu xuyen'\n 'quang ngai' 'kim boi' 'ha giang' 'mai son' 'nghi xuan' 'yen dung'\n 'bac giang' 'phu giao' 'tuy hoa' 'chu pah' 'hiep hoa' 'giao thuy'\n 'my hao' 'cho lach' 'thanh liem' 'dong son' 'huong tra' 'ba vi'\n 'luc ngan' 'tan tru' 'soc trang' 'kim son' 'yen bai' 'nam dinh'\n 'ninh binh' 'thong nhat' 'ca mau' 'vinh loi' 'thai hoa' 'cu kuin'\n 'huong thuy' 'tanh linh' 'cai lay' 'bac lieu' 'chau doc' 'thuan thanh'\n 'can gio' 'ly son' 'tran van thoi' 'vinh bao' 'khoai chau' 'binh xuyen'\n 'vinh long' 'sa dec' 'phung hiep' 'thach thanh' 'cao lanh' 'thai thuy'\n 'song cong' 'ham thuan nam' 'van ninh' 'vinh tuong' 'binh minh' 'long ho'\n 'quang trach' 'dong hung' 'go cong' 'nghia lo' 'bu dang' 'dinh quan'\n 'lac thuy' 'nghia hung' 'duy xuyen' 'kontum' 'chon thanh' 'phong dien'\n 'kien thuy' 'ninh hai' 'thanh mien' 'tan thanh' 'thuan nam' 'bien'\n 'ea kar']\n==================\nTotal unique wards:  1188\n['long hung' 'nghia tru' 'phuong 11' ... 'duc hoa thuong' 'huong mai'\n 'xuan tao']"
      },
      {
        "type": "heading",
        "text": "01.5.4.1 - Province",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* Dominant Tier-1 Metropolises (~75% of Top 20 Volume):\n\t* Ho Chi Minh City (11,788) and Hanoi (10,464) account for a combined 22,252 properties out of the 29,708 total across the top 20 provinces.\n\t* There is a steep more than 6-fold drop between the second-largest market (Hanoi) and the third-largest (Binh Duong, at from 10,464 drop to 1,673).\n* Secondary Satellite & Tourism Hubs (700 - 1,700):\n  * Industrial hubs bordering the two major economic engines (Binh Duong, Dong Nai, Hai Phong) or major coastal tourism cities (Da Nang, Khanh Hoa), forming the second most active market tier. Altogether, the top 5 provinces alone account for 88.2% of the total dataset.\n* The \"Long-Tail\" Markets (Under 500):\n\t* Starting from Hung Yen (405) and Long An (339) down to Binh Dinh (48), listing volume tapers off sharply.\n\n• Preventing Overfitting on Low-Sample Provinces: Provinces with fewer than 100–200 listings (e.g., Ha Nam, Binh Dinh, Dak Lak) can produce unstable regression coefficients due to small sample sizes. Grouping provinces below a set threshold into an \"Other\" category before One-Hot Encoding will improve model generalization.\n• Granular Modeling for Top Hubs: Since Ho Chi Minh City and Hanoi comprise roughly three-quarters of the dataset, building dedicated district-level models for these two cities will yield significantly higher predictive accuracy than a single province-level model."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "Province"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "ho chi minh",
            "c1": "11788",
            "c2": "0.390"
          },
          {
            "c0": "ha noi",
            "c1": "10464",
            "c2": "0.346"
          },
          {
            "c0": "binh duong",
            "c1": "1673",
            "c2": "0.055"
          },
          {
            "c0": "da nang",
            "c1": "1437",
            "c2": "0.048"
          },
          {
            "c0": "dong nai",
            "c1": "829",
            "c2": "0.027"
          },
          {
            "c0": "hai phong",
            "c1": "789",
            "c2": "0.026"
          },
          {
            "c0": "khanh hoa",
            "c1": "744",
            "c2": "0.025"
          },
          {
            "c0": "hung yen",
            "c1": "405",
            "c2": "0.013"
          },
          {
            "c0": "long an",
            "c1": "339",
            "c2": "0.011"
          },
          {
            "c0": "ba ria vung tau",
            "c1": "240",
            "c2": "0.008"
          },
          {
            "c0": "bac ninh",
            "c1": "167",
            "c2": "0.006"
          },
          {
            "c0": "binh thuan",
            "c1": "127",
            "c2": "0.004"
          },
          {
            "c0": "lam dong",
            "c1": "118",
            "c2": "0.004"
          },
          {
            "c0": "quang ninh",
            "c1": "111",
            "c2": "0.004"
          },
          {
            "c0": "can tho",
            "c1": "111",
            "c2": "0.004"
          },
          {
            "c0": "thanh hoa",
            "c1": "109",
            "c2": "0.004"
          },
          {
            "c0": "kien giang",
            "c1": "83",
            "c2": "0.003"
          },
          {
            "c0": "dak lak",
            "c1": "77",
            "c2": "0.003"
          },
          {
            "c0": "ha nam",
            "c1": "49",
            "c2": "0.002"
          },
          {
            "c0": "binh dinh",
            "c1": "48",
            "c2": "0.002"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-28.png",
        "alt": "Bar chart of listing counts for the top 20 provinces, led by ho chi minh (11788) and ha noi (10464).",
        "caption": "Bar Chart of Province"
      },
      {
        "type": "heading",
        "text": "01.5.4.2 - Relationship between Province and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The group with the highest median price does not overlap with the group with the largest record count:\n* Hung Yen leads in median price (at roughly ~8 billion VND, with a wide IQR ranging from ~7 to ~9.2 billion VND), despite having only 405 records.\n* Quang Ninh (median at ~7.3 billion VND) and Bac Ninh (median at ~6.5 billion VND) also rank among the top in median price.\nThis is because sample sizes in these provinces are small, making their price distributions easily skewed by a few large-scale luxury developments (such as the Vincom Ocean Park project in Hung Yen).\n\nBoth Ho Chi Minh City and Hanoi have median prices hovering around ~6 billion VND (with Ho Chi Minh City slightly higher than Hanoi in this chart), accompanied by wide spreads (both IQR and whiskers), reflecting a high diversity of market segments as well as inner-city versus suburban areas. Notably, Hanoi's upper whisker reaches nearly 11.5-11.6 billion VND (the highest on the horizontal axis of the chart)."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-29.png",
        "alt": "Horizontal box plots of Price for the top 20 provinces, ordered by median price.",
        "caption": "Distribution of Price by Top 20 Provinces"
      },
      {
        "type": "heading",
        "text": "01.5.4.2 - Relationship between Province and Price per m2",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Core urban appeal & population density (Hanoi, Ho Chi Minh):**\nAs the two largest economic and administrative hubs, scarce inner-city land, high housing demand, and strong investment activity push both median prices and price dispersion much higher than in other provinces and cities.\n\n* **Suburban / satellite urban / industrial zone spillover (Hung Yen, Bac Ninh, Binh Duong, Dong Nai, Long An):**\nBordering areas or provinces with industrial parks and satellite urban developments tend to show price clusters above the broader provincial baseline (driven by urban developments, major arterial roads, or listings concentrated in growing districts).\n\n* **Tourism & resort appeal (Da Nang, Khanh Hoa, Ba Ria Vung Tau, Quang Ninh, Lam Dong, Kien Giang, Binh Thuan):**\nTourism and resort-driven markets typically exhibit wide price swings, coastal properties, central tourist areas, and scenic views command high prices, whereas areas farther from the center, hillside plots, or outer suburbs are much cheaper."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-30.png",
        "alt": "Horizontal box plots of Price per m² (million VND/m²) for the top 20 provinces.",
        "caption": "Distribution of Price per m² by Top 20 Provinces"
      },
      {
        "type": "heading",
        "text": "01.5.4.3 - Ho Chi Minh's Districts",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Listings concentrate heavily in populous, land-abundant districts such as Go Vap (1,374), Binh Tan (1,163), Thu Duc (1,154), Tan Phu (1,016), and District 12 (940).\n\nEstablished central districts (Districts 1, 3, 4, 5, and 11 at 60-222 listings) rank near the bottom due to limited available land and high price levels.\n\nAdjacent areas (District 7, Nha Be, Hoc Mon, Binh Chanh: 209-644 listings) maintain moderate listing volume driven by urban expansion, whereas distant outer suburbs like Cu Chi (43) and Can Gio (2) show very low housing market activity."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "District"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "go vap",
            "c1": "1374",
            "c2": "0.117"
          },
          {
            "c0": "binh tan",
            "c1": "1164",
            "c2": "0.099"
          },
          {
            "c0": "thu duc",
            "c1": "1154",
            "c2": "0.098"
          },
          {
            "c0": "tan phu",
            "c1": "1016",
            "c2": "0.086"
          },
          {
            "c0": "quan 12",
            "c1": "940",
            "c2": "0.080"
          },
          {
            "c0": "tan binh",
            "c1": "854",
            "c2": "0.072"
          },
          {
            "c0": "binh thanh",
            "c1": "852",
            "c2": "0.072"
          },
          {
            "c0": "quan 9",
            "c1": "713",
            "c2": "0.060"
          },
          {
            "c0": "quan 7",
            "c1": "644",
            "c2": "0.055"
          },
          {
            "c0": "quan 8",
            "c1": "448",
            "c2": "0.038"
          },
          {
            "c0": "phu nhuan",
            "c1": "376",
            "c2": "0.032"
          },
          {
            "c0": "nha be",
            "c1": "359",
            "c2": "0.030"
          },
          {
            "c0": "quan 10",
            "c1": "293",
            "c2": "0.025"
          },
          {
            "c0": "quan 6",
            "c1": "246",
            "c2": "0.021"
          },
          {
            "c0": "hoc mon",
            "c1": "244",
            "c2": "0.021"
          },
          {
            "c0": "quan 3",
            "c1": "222",
            "c2": "0.019"
          },
          {
            "c0": "binh chanh",
            "c1": "209",
            "c2": "0.018"
          },
          {
            "c0": "quan 2",
            "c1": "196",
            "c2": "0.017"
          },
          {
            "c0": "quan 4",
            "c1": "139",
            "c2": "0.012"
          },
          {
            "c0": "quan 11",
            "c1": "136",
            "c2": "0.012"
          },
          {
            "c0": "quan 1",
            "c1": "104",
            "c2": "0.009"
          },
          {
            "c0": "quan 5",
            "c1": "60",
            "c2": "0.005"
          },
          {
            "c0": "cu chi",
            "c1": "43",
            "c2": "0.004"
          },
          {
            "c0": "can gio",
            "c1": "2",
            "c2": "0.000"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-31.png",
        "alt": "Bar chart of listing counts for Ho Chi Minh City's districts, led by go vap (1374).",
        "caption": "Bar Chart of Ho Chi Minh's Districts"
      },
      {
        "type": "heading",
        "text": "01.5.4.4 - Relationship between Ho Chi Minh's Districts and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Prices decline from the urban core to the outer suburbs.  Within the 1-10 billion VND segment, median prices peak in the urban core (6.9-7.5 billion VND, led by District 1), stabilize in expanded inner-city areas such as Binh Thanh, Go Vap, Tan Phu, Thu Duc, and District 7 (6.1-6.7 billion VND), and hit their lowest levels in the outer suburbs (2.2-5.7 billion VND, bottoming out in Can Gio and Cu Chi).\n\nInner-city stability vs. strong suburban polarization. Inner-city districts show compact price spreads (2.2-2.8 billion VND) due to uniform housing types (mid-range apartments and alley houses), whereas suburban areas like Cu Chi and Binh Chanh span wide ranges (1.5-7.6 billion VND) driven by a mix of small plots/houses and large-area properties.\n\nNotable exceptions, despite bordering the city center, District 4 records a low median price (~4.95 billion VND) due to its narrow-alley housing stock, while Tan Binh exhibits a cluster of unusually low-priced outliers (1-1.6 billion VND) from mini-apartments and studios."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-32.png",
        "alt": "Horizontal box plots of Price for Ho Chi Minh City's districts, ordered by median price.",
        "caption": "Distribution of Price by Ho Chi Minh's Districts"
      },
      {
        "type": "heading",
        "text": "01.5.4.4 - Relationship between Ho Chi Minh's Districts and Price per m²",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Central & near-central group with the highest prices (District 5, District 1, District 3, District 10, Phu Nhuan):**\nMedians sit around ~150-190 million VND/m², with wide IQRs and large spread driven by commercial shophouses, established business districts, and high-value land.\n\n* **Inner-city / central-adjacent districts (District 11, Binh Thanh, Tan Binh, District 6, District 4, Go Vap, Tan Phu, District 8, District 7):**\nMedians typically range from ~90-140 million VND/m². In districts with mixed property types, residential developments, or commercial plots—such as quan 8, tan binh, and binh thanh—the box and whisker spread is fairly wide.\n\n* **Thu Duc City & fringe/outer districts (District 2, Binh Tan, Thu Duc, Nha Be, District 9, Binh Chanh, District 12):**\nMedians drop to roughly ~70-95 million VND/m². Notably, Binh Chanh has a fairly long IQR (from ~40 to nearly ~90 million VND/m²), reflecting a wide gap between developed/bordering areas and more rural or distant parts of the district.\n\n* **Outlying suburban districts far from the center (Hoc Mon, Can Gio, Cu Chi):**\nThese have the lowest price levels in Ho Chi Minh City, with medians around only ~15-45 million VND/m²."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-33.png",
        "alt": "Horizontal box plots of Price per m² (million VND/m²) for Ho Chi Minh City's districts.",
        "caption": "Distribution of Price per m² by Ho Chi Minh's Districts"
      },
      {
        "type": "heading",
        "text": "01.5.4.5 - Hanoi's Districts",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Real estate listings in Hanoi follow a long-tail distribution, heavily concentrated in densely populated and rapidly urbanizing districts, while outlying districts have very few samples. Hoan Kiem is the central-core exception, it has only 51 listings due to its small area, scarce land supply, and limited new housing inventory."
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": "District"
          },
          {
            "key": "c1",
            "label": "count",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Rate",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "ha dong",
            "c1": "1301",
            "c2": "0.124"
          },
          {
            "c0": "long bien",
            "c1": "1263",
            "c2": "0.121"
          },
          {
            "c0": "hoang mai",
            "c1": "1025",
            "c2": "0.098"
          },
          {
            "c0": "dong da",
            "c1": "983",
            "c2": "0.094"
          },
          {
            "c0": "nam tu liem",
            "c1": "781",
            "c2": "0.075"
          },
          {
            "c0": "hai ba trung",
            "c1": "774",
            "c2": "0.074"
          },
          {
            "c0": "thanh xuan",
            "c1": "768",
            "c2": "0.073"
          },
          {
            "c0": "cau giay",
            "c1": "571",
            "c2": "0.055"
          },
          {
            "c0": "ba dinh",
            "c1": "550",
            "c2": "0.053"
          },
          {
            "c0": "bac tu liem",
            "c1": "515",
            "c2": "0.049"
          },
          {
            "c0": "hoai duc",
            "c1": "486",
            "c2": "0.046"
          },
          {
            "c0": "thanh tri",
            "c1": "403",
            "c2": "0.039"
          },
          {
            "c0": "tay ho",
            "c1": "354",
            "c2": "0.034"
          },
          {
            "c0": "chuong my",
            "c1": "153",
            "c2": "0.015"
          },
          {
            "c0": "gia lam",
            "c1": "128",
            "c2": "0.012"
          },
          {
            "c0": "dong anh",
            "c1": "121",
            "c2": "0.012"
          },
          {
            "c0": "quoc oai",
            "c1": "83",
            "c2": "0.008"
          },
          {
            "c0": "thanh oai",
            "c1": "53",
            "c2": "0.005"
          },
          {
            "c0": "hoan kiem",
            "c1": "51",
            "c2": "0.005"
          },
          {
            "c0": "thuong tin",
            "c1": "30",
            "c2": "0.003"
          },
          {
            "c0": "dan phuong",
            "c1": "20",
            "c2": "0.002"
          },
          {
            "c0": "me linh",
            "c1": "18",
            "c2": "0.002"
          },
          {
            "c0": "soc son",
            "c1": "10",
            "c2": "0.001"
          },
          {
            "c0": "son tay",
            "c1": "7",
            "c2": "0.001"
          },
          {
            "c0": "ba vi",
            "c1": "6",
            "c2": "0.001"
          },
          {
            "c0": "thach that",
            "c1": "5",
            "c2": "0.000"
          },
          {
            "c0": "ung hoa",
            "c1": "4",
            "c2": "0.000"
          },
          {
            "c0": "phu xuyen",
            "c1": "1",
            "c2": "0.000"
          }
        ]
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-34.png",
        "alt": "Bar chart of listing counts for Hanoi's districts, led by ha dong (1301) and long bien (1263).",
        "caption": "Bar Chart of Hanoi's Districts"
      },
      {
        "type": "heading",
        "text": "01.5.4.6 - Relationship between Hanoi's Districts and Price",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The top group concentrates in land-abundant, rapidly urbanizing districts with large new urban developments, such as Ha Dong (1,301 listings), Long Bien (1,263), Hoang Mai (1,025), Dong Da (983), and Nam Tu Liem (781). The top three districts alone exceed the 1,000-listing mark, accounting for a substantial share of total market supply.\n\nThe historic urban core shows very low supply, while established inner districts maintain moderate volume. The historic central district of Hoan Kiem records only 51 listings, ranking near the bottom of the chart due to saturated land and high price levels. Conversely, other established inner-city districts such as Hai Ba Trung (774), Thanh Xuan (768), Cau Giay (571), and Ba Dinh (550) maintain active housing market volume at a moderate-to-high level.\n\nPeri-urban and outer suburbs exhibit strong infrastructure-driven polarization. Rapidly urbanizing adjacent districts like Hoai Duc (486) and Thanh Tri (403) match the listing volume of several inner-city districts (surpassing even Tay Ho at 354 listings), followed by Chuong My (153), Gia Lam (128), and Dong Anh (121). In contrast, distant outer suburbs such as Soc Son (10), Son Tay (7), Ba Vi (6), Thach That (5), Ung Hoa (4), and Phu Xuyen (1) show minimal housing market activity."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-35.png",
        "alt": "Horizontal box plots of Price for Hanoi's districts, ordered by median price.",
        "caption": "Distribution of Price by Top 20 Districts (Hanoi)"
      },
      {
        "type": "heading",
        "text": "01.5.4.7 - Relationship between Hanoi's Districts and Price per m²",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "* **Central core (Hoan Kiem to Hai Ba Trung):** Highest prices (medians around ~160-180 million VND/m²) and wide price spread due to scarce land supply and a high concentration of commercial properties.\n\n* **Expanded inner city (Nam Tu Liem to Long Bien):** Medians dip slightly to ~135-155 million VND/m², with ha dong in particular showing sharp polarization between alley houses and new urban developments.\n\n* **Urbanization buffer zone (Thuong Tin to Me Linh):** Transitional medians around ~65-120 million VND/m², declining with distance from the center.\n\n* **Far suburbs:** Lowest prices (~20-65 million VND/m²) and lower volatility."
      },
      {
        "type": "figure",
        "src": "figures/tabular/fig-36.png",
        "alt": "Horizontal box plots of Price per m² (million VND/m²) for Hanoi's districts.",
        "caption": "Distribution of Price per m² by Hanoi's Districts"
      }
    ]
  },
  {
    "id": "tabular-preprocessing",
    "title": "02 - Preprocessing",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "metrics",
        "items": [
          {
            "label": "Entries before preprocessing",
            "value": "30229"
          },
          {
            "label": "Columns before preprocessing",
            "value": "17"
          },
          {
            "label": "Entries after deleting rows",
            "value": "30162"
          },
          {
            "label": "Columns after deleting columns",
            "value": "12"
          }
        ]
      },
      {
        "type": "output",
        "content": "Overview dataset before preprocessing\n<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30229 entries, 0 to 30228\nData columns (total 17 columns):\n #   Column             Non-Null Count  Dtype  \n---  ------             --------------  -----  \n 0   Address            30229 non-null  object \n 1   Area               30229 non-null  Float64\n 2   Frontage           18665 non-null  Float64\n 3   Access Road        16932 non-null  Float64\n 4   House direction    8990 non-null   string \n 5   Balcony direction  5246 non-null   string \n 6   Floors             26626 non-null  Int64  \n 7   Bedrooms           25067 non-null  Int64  \n 8   Bathrooms          23155 non-null  Int64  \n 9   Legal status       25723 non-null  string \n 10  Furniture state    16110 non-null  string \n 11  Price              30229 non-null  Float64\n 12  Detail address     27400 non-null  object \n 13  Ward               30229 non-null  object \n 14  District           30229 non-null  object \n 15  Province           30229 non-null  object \n 16  Price per m2       30229 non-null  Float64\ndtypes: Float64(5), Int64(3), object(5), string(4)\nmemory usage: 4.2+ MB"
      },
      {
        "type": "heading",
        "text": "02.1 - Delete rows",
        "level": 3
      },
      {
        "type": "heading",
        "text": "02.1.1 - Frontage greater Area case",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Delete rows have Frontage greater Area because the other dimension is smaller than 1m at this case."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30165 entries, 0 to 30164\nData columns (total 17 columns):\n #   Column             Non-Null Count  Dtype  \n---  ------             --------------  -----  \n 0   Address            30165 non-null  object \n 1   Area               30165 non-null  Float64\n 2   Frontage           18601 non-null  Float64\n 3   Access Road        16885 non-null  Float64\n 4   House direction    8971 non-null   string \n 5   Balcony direction  5233 non-null   string \n 6   Floors             26563 non-null  Int64  \n 7   Bedrooms           25005 non-null  Int64  \n 8   Bathrooms          23095 non-null  Int64  \n 9   Legal status       25660 non-null  string \n 10  Furniture state    16067 non-null  string \n 11  Price              30165 non-null  Float64\n 12  Detail address     27346 non-null  object \n 13  Ward               30165 non-null  object \n 14  District           30165 non-null  object \n 15  Province           30165 non-null  object \n 16  Price per m2       30165 non-null  Float64\ndtypes: Float64(5), Int64(3), object(5), string(4)\nmemory usage: 4.1+ MB"
      },
      {
        "type": "heading",
        "text": "02.1.2 - Price per m² is extreme over case",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Delete rows have Price per m² is over 1 billion."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30165 entries, 0 to 30164\nData columns (total 17 columns):\n #   Column             Non-Null Count  Dtype  \n---  ------             --------------  -----  \n 0   Address            30165 non-null  object \n 1   Area               30165 non-null  Float64\n 2   Frontage           18601 non-null  Float64\n 3   Access Road        16885 non-null  Float64\n 4   House direction    8971 non-null   string \n 5   Balcony direction  5233 non-null   string \n 6   Floors             26563 non-null  Int64  \n 7   Bedrooms           25005 non-null  Int64  \n 8   Bathrooms          23095 non-null  Int64  \n 9   Legal status       25660 non-null  string \n 10  Furniture state    16067 non-null  string \n 11  Price              30165 non-null  Float64\n 12  Detail address     27346 non-null  object \n 13  Ward               30165 non-null  object \n 14  District           30165 non-null  object \n 15  Province           30165 non-null  object \n 16  Price per m2       30165 non-null  Float64\ndtypes: Float64(5), Int64(3), object(5), string(4)\nmemory usage: 4.1+ MB"
      },
      {
        "type": "heading",
        "text": "02.1.3 - Error address",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Delete rows have error address."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30162 entries, 0 to 30161\nData columns (total 17 columns):\n #   Column             Non-Null Count  Dtype  \n---  ------             --------------  -----  \n 0   Address            30162 non-null  object \n 1   Area               30162 non-null  Float64\n 2   Frontage           18600 non-null  Float64\n 3   Access Road        16883 non-null  Float64\n 4   House direction    8969 non-null   string \n 5   Balcony direction  5232 non-null   string \n 6   Floors             26560 non-null  Int64  \n 7   Bedrooms           25003 non-null  Int64  \n 8   Bathrooms          23093 non-null  Int64  \n 9   Legal status       25658 non-null  string \n 10  Furniture state    16065 non-null  string \n 11  Price              30162 non-null  Float64\n 12  Detail address     27346 non-null  object \n 13  Ward               30162 non-null  object \n 14  District           30162 non-null  object \n 15  Province           30162 non-null  object \n 16  Price per m2       30162 non-null  Float64\ndtypes: Float64(5), Int64(3), object(5), string(4)\nmemory usage: 4.1+ MB"
      },
      {
        "type": "heading",
        "text": "02.2 - Delete columns",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* Delete columns have too high missing rate (House direction and Balcony direction)\n* Delete Address column because its already splited.\n* Delete Detail address column because we do not use it in model.\n* Delete Price per m² column to avoid dataleakable."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30162 entries, 0 to 30161\nData columns (total 12 columns):\n #   Column           Non-Null Count  Dtype  \n---  ------           --------------  -----  \n 0   Area             30162 non-null  Float64\n 1   Frontage         18600 non-null  Float64\n 2   Access Road      16883 non-null  Float64\n 3   Floors           26560 non-null  Int64  \n 4   Bedrooms         25003 non-null  Int64  \n 5   Bathrooms        23093 non-null  Int64  \n 6   Legal status     25658 non-null  string \n 7   Furniture state  16065 non-null  string \n 8   Price            30162 non-null  Float64\n 9   Ward             30162 non-null  object \n 10  District         30162 non-null  object \n 11  Province         30162 non-null  object \ndtypes: Float64(4), Int64(3), object(3), string(2)\nmemory usage: 3.0+ MB"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Area",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Frontage",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Access Road",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Floors",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "Bedrooms",
            "align": "right"
          },
          {
            "key": "c6",
            "label": "Bathrooms",
            "align": "right"
          },
          {
            "key": "c7",
            "label": "Legal status"
          },
          {
            "key": "c8",
            "label": "Furniture state"
          },
          {
            "key": "c9",
            "label": "Price",
            "align": "right"
          },
          {
            "key": "c10",
            "label": "Ward"
          },
          {
            "key": "c11",
            "label": "District"
          },
          {
            "key": "c12",
            "label": "Province"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "84.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "4",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "Have certificate",
            "c8": "<NA>",
            "c9": "8.6",
            "c10": "long hung",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "1",
            "c1": "60.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "5",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "<NA>",
            "c8": "<NA>",
            "c9": "7.5",
            "c10": "nghia tru",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "2",
            "c1": "90.0",
            "c2": "6.0",
            "c3": "13.0",
            "c4": "5",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "Sale contract",
            "c8": "<NA>",
            "c9": "8.9",
            "c10": "nghia tru",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "3",
            "c1": "54.0",
            "c2": "<NA>",
            "c3": "3.5",
            "c4": "2",
            "c5": "2",
            "c6": "3",
            "c7": "Have certificate",
            "c8": "Full",
            "c9": "5.35",
            "c10": "phuong 11",
            "c11": "go vap",
            "c12": "ho chi minh"
          },
          {
            "c0": "4",
            "c1": "92.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "2",
            "c5": "4",
            "c6": "4",
            "c7": "Have certificate",
            "c8": "Full",
            "c9": "6.9",
            "c10": "phuong 8",
            "c11": "go vap",
            "c12": "ho chi minh"
          }
        ]
      },
      {
        "type": "heading",
        "text": "02.3 - Handling remain columns",
        "level": 3
      },
      {
        "type": "heading",
        "text": "02.3.1 - Furniture state",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* \"Full\" to \"Đầy đủ nội thất\" and \"Basic\" to \"Chỉ có nội thất căn bản\".\n* In real estate listings, missing values typically indicate undeclared information or a bare-shell/unspecified property condition, so they will be imputed as 'Unknown'."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30162 entries, 0 to 30161\nData columns (total 12 columns):\n #   Column           Non-Null Count  Dtype  \n---  ------           --------------  -----  \n 0   Area             30162 non-null  Float64\n 1   Frontage         18600 non-null  Float64\n 2   Access Road      16883 non-null  Float64\n 3   Floors           26560 non-null  Int64  \n 4   Bedrooms         25003 non-null  Int64  \n 5   Bathrooms        23093 non-null  Int64  \n 6   Legal status     25658 non-null  string \n 7   Furniture state  30162 non-null  string \n 8   Price            30162 non-null  Float64\n 9   Ward             30162 non-null  object \n 10  District         30162 non-null  object \n 11  Province         30162 non-null  object \ndtypes: Float64(4), Int64(3), object(3), string(2)\nmemory usage: 3.0+ MB"
      },
      {
        "type": "heading",
        "text": "02.3.2 - Legal status",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "* \"Have certificate\" to \"Đã có sổ\" and \"Sale contract\" to \"Hợp đồng mua bán\".\n* Fill missing values with 'Unknown' instead of forcing them into a specific legal document type, as missing legal information is a real-world signal in property listings."
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 30162 entries, 0 to 30161\nData columns (total 12 columns):\n #   Column           Non-Null Count  Dtype  \n---  ------           --------------  -----  \n 0   Area             30162 non-null  Float64\n 1   Frontage         18600 non-null  Float64\n 2   Access Road      16883 non-null  Float64\n 3   Floors           26560 non-null  Int64  \n 4   Bedrooms         25003 non-null  Int64  \n 5   Bathrooms        23093 non-null  Int64  \n 6   Legal status     30162 non-null  string \n 7   Furniture state  30162 non-null  string \n 8   Price            30162 non-null  Float64\n 9   Ward             30162 non-null  object \n 10  District         30162 non-null  object \n 11  Province         30162 non-null  object \ndtypes: Float64(4), Int64(3), object(3), string(2)\nmemory usage: 3.0+ MB"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Area",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Frontage",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Access Road",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Floors",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "Bedrooms",
            "align": "right"
          },
          {
            "key": "c6",
            "label": "Bathrooms",
            "align": "right"
          },
          {
            "key": "c7",
            "label": "Legal status"
          },
          {
            "key": "c8",
            "label": "Furniture state"
          },
          {
            "key": "c9",
            "label": "Price",
            "align": "right"
          },
          {
            "key": "c10",
            "label": "Ward"
          },
          {
            "key": "c11",
            "label": "District"
          },
          {
            "key": "c12",
            "label": "Province"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "84.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "4",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "Đã có sổ",
            "c8": "Unknown",
            "c9": "8.6",
            "c10": "long hung",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "1",
            "c1": "60.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "5",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "Unknown",
            "c8": "Unknown",
            "c9": "7.5",
            "c10": "nghia tru",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "2",
            "c1": "90.0",
            "c2": "6.0",
            "c3": "13.0",
            "c4": "5",
            "c5": "<NA>",
            "c6": "<NA>",
            "c7": "Hợp đồng mua bán",
            "c8": "Unknown",
            "c9": "8.9",
            "c10": "nghia tru",
            "c11": "van giang",
            "c12": "hung yen"
          },
          {
            "c0": "3",
            "c1": "54.0",
            "c2": "<NA>",
            "c3": "3.5",
            "c4": "2",
            "c5": "2",
            "c6": "3",
            "c7": "Đã có sổ",
            "c8": "Đầy đủ nội thất",
            "c9": "5.35",
            "c10": "phuong 11",
            "c11": "go vap",
            "c12": "ho chi minh"
          },
          {
            "c0": "4",
            "c1": "92.0",
            "c2": "<NA>",
            "c3": "<NA>",
            "c4": "2",
            "c5": "4",
            "c6": "4",
            "c7": "Đã có sổ",
            "c8": "Đầy đủ nội thất",
            "c9": "6.9",
            "c10": "phuong 8",
            "c11": "go vap",
            "c12": "ho chi minh"
          }
        ]
      },
      {
        "type": "heading",
        "text": "02.3.3 - Split samples and preprocessing for remain columns",
        "level": 4
      },
      {
        "type": "heading",
        "text": "02.3.3.1 - Add missing columns",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Add missingness indicator columns to help the model so that the model learns the absence of information itself."
      },
      {
        "type": "heading",
        "text": "02.3.3.2 - Split sample",
        "level": 5
      },
      {
        "type": "heading",
        "text": "02.3.3.3 - Group rare provinces into 'Other'",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "Provinces from Binh Duong (ranked 3rd) onward have a significantly lower number of houses for sale compared to Ho Chi Minh City and Hanoi, so grouping them into 'Other' helps prevent bias."
      },
      {
        "type": "heading",
        "text": "02.3.3.4 - Set median for missing value",
        "level": 5
      },
      {
        "type": "markdown",
        "content": "The remaining features depend heavily on Address, so instead of imputing with the overall mean or median, we fill missing values using the group median by District."
      },
      {
        "type": "heading",
        "text": "02.3.3.5 - Cast categorical columns",
        "level": 5
      }
    ]
  },
  {
    "id": "tabular-model-training",
    "title": "O3 - Model training",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "metrics",
        "items": [
          {
            "label": "Decision tree · Test R²",
            "value": "0.4768",
            "hint": "Test n=6033"
          },
          {
            "label": "LightGBM · Test R²",
            "value": "0.7075",
            "hint": "Test n=6033"
          },
          {
            "label": "XGBoost · Test R²",
            "value": "0.7165",
            "hint": "Test n=6033"
          }
        ]
      },
      {
        "type": "heading",
        "text": "O3.1 - Decision tree",
        "level": 3
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test R²",
            "value": "0.4768",
            "hint": "Validation (OOF): 0.4265"
          },
          {
            "label": "Test RMSE",
            "value": "1.5919",
            "hint": "Validation (OOF): 1.6778"
          },
          {
            "label": "Test MAE",
            "value": "1.2426",
            "hint": "Validation (OOF): 1.2995"
          },
          {
            "label": "Test MAPE",
            "value": "25.84%",
            "hint": "Validation (OOF): 26.81%"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "* **Overall performance:** Trails both boosting models substantially (R² = 0.4265 on Validation and 0.4768 on Test; MAPE up to 26.81% and 25.84%), indicating that a single tree lacks the capacity to capture complex nonlinear interactions in housing price data.\n\n* **Split consistency:** Despite lower scores, the split gap remains moderate (MAPE differs by 0.97%, with Test outperforming Validation), meaning the drop is not due to severe split mismatch or localized overfitting.\n\n* **Error structure:** Both MAE (~1.24–1.30) and RMSE (~1.59–1.68) are noticeably higher, while the RMSE / MAE ratio stays at ~1.28–1.29x, pointing to errors spreading more broadly across samples rather than being concentrated primarily in the high-price tail."
      },
      {
        "type": "output",
        "content": "=== Validation (OOF) (n=24129) ===\nMAPE : 26.81%\nMAE  : 1.2995\nRMSE : 1.6778\nR²   : 0.4265\n\n=== Test (n=6033) ===\nMAPE : 25.84%\nMAE  : 1.2426\nRMSE : 1.5919\nR²   : 0.4768"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Real price",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Predict price",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "2.8",
            "c2": "2.65"
          },
          {
            "c0": "1",
            "c1": "9.9",
            "c2": "7.54"
          },
          {
            "c0": "2",
            "c1": "2.7",
            "c2": "3.44"
          },
          {
            "c0": "3",
            "c1": "3.8",
            "c2": "5.23"
          },
          {
            "c0": "4",
            "c1": "4.9",
            "c2": "6.07"
          }
        ]
      },
      {
        "type": "heading",
        "text": "O3.2 - LightGBM",
        "level": 3
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test R²",
            "value": "0.7075",
            "hint": "Validation (OOF): 0.6941"
          },
          {
            "label": "Test RMSE",
            "value": "1.1902",
            "hint": "Validation (OOF): 1.2253"
          },
          {
            "label": "Test MAE",
            "value": "0.8570",
            "hint": "Validation (OOF): 0.8837"
          },
          {
            "label": "Test MAPE",
            "value": "16.55%",
            "hint": "Validation (OOF): 17.08%"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "* **Overall performance:** Achieves the strongest Validation (OOF) results (R² = 0.6941) and the lowest MAPE on both Validation (17.08%) and Test (16.55%), with Test R² reaching 0.7075.\n\n* **Split consistency:** The gap between Validation and Test is minimal (MAPE differs by 0.53%, MAE by 0.0267, and RMSE by 0.0351), with Test slightly ahead and no clear signs of overfitting.\n\n* **Error structure:** The RMSE / MAE ratio is around 1.39x, which aligns well with real estate data that has a heavy upper price tail—suggesting larger errors are driven by higher-priced properties rather than extreme outliers distorting the whole model."
      },
      {
        "type": "output",
        "content": "=== Validation (OOF) (n=24129) ===\nMAPE : 17.08%\nMAE  : 0.8837\nRMSE : 1.2253\nR²   : 0.6941\n\n=== Test (n=6033) ===\nMAPE : 16.55%\nMAE  : 0.8570\nRMSE : 1.1902\nR²   : 0.7075"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Real price",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Predict price",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "2.8",
            "c2": "2.92"
          },
          {
            "c0": "1",
            "c1": "9.9",
            "c2": "8.73"
          },
          {
            "c0": "2",
            "c1": "2.7",
            "c2": "3.19"
          },
          {
            "c0": "3",
            "c1": "3.8",
            "c2": "2.72"
          },
          {
            "c0": "4",
            "c1": "4.9",
            "c2": "5.73"
          }
        ]
      },
      {
        "type": "heading",
        "text": "O3.3 - XGBoost",
        "level": 3
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test R²",
            "value": "0.7165",
            "hint": "Validation (OOF): 0.6918"
          },
          {
            "label": "Test RMSE",
            "value": "1.1718",
            "hint": "Validation (OOF): 1.2299"
          },
          {
            "label": "Test MAE",
            "value": "0.8501",
            "hint": "Validation (OOF): 0.8860"
          },
          {
            "label": "Test MAPE",
            "value": "16.87%",
            "hint": "Validation (OOF): 17.74%"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "* **Overall performance:** Achieves the strongest Test results among the three models (R² = 0.7165, RMSE = 1.1718, MAE = 0.8501), while staying very close to LightGBM on Validation (R² = 0.6918 vs. 0.6941).\n\n* **Split consistency:** Improves steadily from Validation to Test (MAPE drops from 17.74% to 16.87%, MAE from 0.8860 to 0.8501), indicating solid generalization across splits.\n\n* **Error structure:** The RMSE / MAE ratio is around 1.38–1.39x, reflecting an error distribution similar to LightGBM while achieving tighter absolute errors on the Test set."
      },
      {
        "type": "output",
        "content": "=== Validation (OOF) (n=24129) ===\nMAPE : 17.74%\nMAE  : 0.8860\nRMSE : 1.2299\nR²   : 0.6918\n\n=== Test (n=6033) ===\nMAPE : 16.87%\nMAE  : 0.8501\nRMSE : 1.1718\nR²   : 0.7165"
      },
      {
        "type": "table",
        "columns": [
          {
            "key": "c0",
            "label": ""
          },
          {
            "key": "c1",
            "label": "Real price",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Predict price",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "2.8",
            "c2": "2.62"
          },
          {
            "c0": "1",
            "c1": "9.9",
            "c2": "8.71"
          },
          {
            "c0": "2",
            "c1": "2.7",
            "c2": "3.04"
          },
          {
            "c0": "3",
            "c1": "3.8",
            "c2": "1.78"
          },
          {
            "c0": "4",
            "c1": "4.9",
            "c2": "5.41"
          }
        ]
      },
      {
        "type": "heading",
        "text": "O3.4 - Comparing Decision tree, LightGBM and XGBoost",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Boosting clearly outperforms a single tree:** Both LightGBM and XGBoost beat the Decision Tree across every metric (+0.23 to +0.24 higher Test R² and +0.27 higher Validation R², ~9–10% lower MAPE, and Test MAE reduced from 1.24 to ~0.85–0.86). Combining weak learners via boosting captures nonlinear relationships among location, area, and property attributes much better than a single tree.\n* **XGBoost leads on Test R² and absolute error, LightGBM leads on Validation and MAPE:** XGBoost achieves the highest Test R² (0.7165 vs. 0.7075) and lowest Test MAE (0.8501) and RMSE (1.1718). LightGBM edges ahead on Validation OOF across all metrics (R² = 0.6941 vs. 0.6918) and maintains lower MAPE by 0.66% on Validation and 0.32% on Test.\n* **Consistent evaluation reliability:** All three models perform slightly better on Test than on Validation (OOF), confirming that the train/validation/test split, per-fold encoding, and log-target transformation are working consistently without obvious data leakage."
      },
      {
        "type": "table",
        "caption": "Compiled from the printed metrics above (best Test R² highlighted).",
        "columns": [
          {
            "key": "c0",
            "label": "Model"
          },
          {
            "key": "val_MAPE",
            "label": "Validation (OOF) MAPE",
            "align": "right"
          },
          {
            "key": "val_MAE",
            "label": "Validation (OOF) MAE",
            "align": "right"
          },
          {
            "key": "val_RMSE",
            "label": "Validation (OOF) RMSE",
            "align": "right"
          },
          {
            "key": "val_R²",
            "label": "Validation (OOF) R²",
            "align": "right"
          },
          {
            "key": "test_MAPE",
            "label": "Test MAPE",
            "align": "right"
          },
          {
            "key": "test_MAE",
            "label": "Test MAE",
            "align": "right"
          },
          {
            "key": "test_RMSE",
            "label": "Test RMSE",
            "align": "right"
          },
          {
            "key": "test_R²",
            "label": "Test R²",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Decision tree",
            "val_MAPE": "26.81%",
            "val_MAE": "1.2995",
            "val_RMSE": "1.6778",
            "val_R²": "0.4265",
            "test_MAPE": "25.84%",
            "test_MAE": "1.2426",
            "test_RMSE": "1.5919",
            "test_R²": "0.4768"
          },
          {
            "c0": "LightGBM",
            "val_MAPE": "17.08%",
            "val_MAE": "0.8837",
            "val_RMSE": "1.2253",
            "val_R²": "0.6941",
            "test_MAPE": "16.55%",
            "test_MAE": "0.8570",
            "test_RMSE": "1.1902",
            "test_R²": "0.7075"
          },
          {
            "c0": "XGBoost",
            "val_MAPE": "17.74%",
            "val_MAE": "0.8860",
            "val_RMSE": "1.2299",
            "val_R²": "0.6918",
            "test_MAPE": "16.87%",
            "test_MAE": "0.8501",
            "test_RMSE": "1.1718",
            "test_R²": "0.7165"
          }
        ],
        "highlightBest": {
          "key": "test_R²",
          "mode": "max"
        }
      }
    ]
  },
  {
    "id": "tabular-conclusion",
    "title": "04 - Conclusion",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "markdown",
        "content": "- **Dataset Overview:** The analysis explores the Vietnam Housing Dataset (2024) consisting of **30,229** property listings across **12** features (`Address`, `Area`, `Frontage`, `Access Road`, `House direction`, `Balcony direction`, `Floors`, `Bedrooms`, `Bathrooms`, `Legal status`, `Furniture state`, and the target `Price` in billion VND).\n- **Data Quality & Missingness:**\n  - The dataset contains **0 exact duplicates** and **0 non-positive values** across numeric columns.\n  - **9 out of 12** columns contain missing values. `Balcony direction` (82.65%) and `House direction` (70.26%) have excessive missing rates and are strong candidates for removal, while `Bathrooms` (23.40%) and `Bedrooms` (17.08%) show high missingness co-occurrence ($r = 0.8$).\n- **Feature Distributions & Domain Checks:**\n  - `Price` is nearly symmetric (mean **5.87**, median **5.90** billion VND, range **1.0–11.5**). In contrast, `Area` (skew **3.89**), `Frontage` (skew **8.09**), and `Access Road` (skew **3.74**) are heavily right-skewed.\n  - Domain-specific checks against **TCVN 9411:2012** (minimum area $\\ge 30\\text{ m}^2$, frontage $\\ge 3.0\\text{ m}$, aspect ratio 1:1–1:10) and **Circular No. 06/2021/TT-BXD** (mostly 1–7 floors, with only 5 records exceeding 7 floors) confirmed a small proportion of structural anomalies (~0.3%–3.8%) to clean prior to modeling.\n- **Key Price Drivers:** `Area`, `Frontage`, and `Access Road` alone do not exhibit a strict global linear correlation with `Price` due to the dominant impact of **location (`Address`)**. Meanwhile, structural capacity features such as `Floors` and `Bedrooms` show a clear upward trend in median property price."
      }
    ]
  },
  {
    "id": "tabular-future-directions",
    "title": "05 - Future Development Directions",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "markdown",
        "content": "- **Location Feature Engineering:** Parse `Address` into structured administrative levels (Province/City, District, Ward, Street) and apply target encoding or geospatial coordinates (distance to city centers, major roads, and amenities) to capture the strong regional price variance.\n- **Data Cleaning & Imputation Pipeline:** Drop ultra-sparse columns (`Balcony direction`, `House direction`), filter out domain anomalies (e.g., `Area` < 30 m², `Floors` > 7), and apply group-wise imputation (e.g., median by District/Property type) for `Frontage`, `Access Road`, `Bedrooms`, and `Bathrooms`.\n- **Feature Transformation & Interaction Terms:** Apply log/quantile transformations to skewed features (`Area`, `Frontage`, `Access Road`) and engineer domain features such as `Price_per_m2` (for analysis), `Area_x_Floors` (estimated total floor area), and `Frontage_to_Depth` ratio.\n- **Model Benchmarking & Tuning:** Train and compare tree-based regression models (`DecisionTreeRegressor`, `LightGBM`, `XGBoost`) using `KFold` cross-validation on `RMSE`, `MAE`, `MAPE`, and `R²`, followed by hyperparameter tuning (e.g., Optuna) and feature importance analysis (SHAP) to interpret price drivers across different cities.\n- **Deployment & Data Enrichment:** Package the best-performing pipeline into an interactive web app (e.g., Streamlit/Gradio) for real-time price estimation, and enrich the dataset with temporal listing dates and macroeconomic/infrastructure indicators to track market trends over time."
      }
    ]
  }
]
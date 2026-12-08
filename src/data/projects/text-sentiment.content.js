/**
 * Content for the Text project page, extracted from `asm_text (8).ipynb`.
 * Same layout as the Tabular project page: notebook prose, tables and figure
 * outputs only — no source code.
 */

export const pageTitle = "VIETNAMESE MEDICAL QA EXPLORATION & SPECIALTY CLASSIFICATION"

export const problem =
  "This analysis explores the Vietnamese medical Q&A dataset (vietnamese_medical_qa.csv, 9,335 raw records) to examine its schema, missing values, duplicate patterns, text length distributions, lexical characteristics, and specialty distribution. It includes exploratory data analysis (EDA), LLM-assisted specialty labeling (deepseek-chat), multi-word Vietnamese stop-word preprocessing, stratified 3-way splitting (Train / Validation / Test), and hyperparameter-tuned multi-class text classification (Decision Tree, Logistic Regression, and Linear SVM) to predict medical specialties from patient questions."

export const dataset = {
  "Data source": "vietnamese_medical_qa.csv (paired with reference files umc_hcmc_departments.csv and vietnamese-stopwords.csv)",
  "url": "https://huggingface.co/datasets/hungnm/vietnamese-medical-qa",
  "Dataset description": "This dataset contains Vietnamese patient-doctor medical question-and-answer pairs (question and answer). After quality inspection and deduplication, each record is enriched with a medical specialty label (llm_label, llm_slug, and reason) to support exploratory lexical analysis and specialty routing classification."
}

export const sections = [
  {
    "id": "text-eda",
    "title": "01 - EDA",
    "defaultOpen": true,
    "blocks": [
      {
        "type": "markdown",
        "content": "* **Data source:** `vietnamese_medical_qa.csv` (paired with reference files `umc_hcmc_departments.csv` and `vietnamese-stopwords.csv`)\n* **Dataset description:** This dataset contains Vietnamese patient-doctor medical question-and-answer pairs (`question` and `answer`). After quality inspection and deduplication, each record is enriched with a medical specialty label (`llm_label`, `llm_slug`, and `reason`) to support exploratory lexical analysis and specialty routing classification."
      },
      {
        "type": "heading",
        "text": "01.1 - Setup, global configuration & dataset loading",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "1. Import required libraries and define global configuration constants (paths, split ratios, TF-IDF parameters, random seeds, and visualization defaults)\n2. Define reusable visualization, text-processing, and model-evaluation helpers\n3. Mount Google Drive, load dataset files, and inspect dataset schema and sample records"
      },
      {
        "type": "output",
        "content": "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 9335 entries, 0 to 9334\nData columns (total 2 columns):\n #   Column    Non-Null Count  Dtype \n---  ------    --------------  ----- \n 0   answer    9335 non-null   string\n 1   question  9335 non-null   string\ndtypes: string(2)\nmemory usage: 146.0 KB"
      },
      {
        "type": "table",
        "caption": "First 10 raw records of vietnamese_medical_qa.csv (long answer and question text is truncated by pandas).",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "answer"
          },
          {
            "key": "c2",
            "label": "question"
          }
        ],
        "rows": [
          {
            "c0": "2554",
            "c1": "Chào bạn! Theo những điều bạn diễn tả, có thể ...",
            "c2": "Chào bác sĩ! Con hay đi chơi game ở quán nét c..."
          },
          {
            "c0": "6562",
            "c1": "Chào chị, Rối loạn kinh nguyệt ở phụ nữ có nhi...",
            "c2": "Xin chào bác sĩ, 2 tháng nay tôi chưa thấy kịn..."
          },
          {
            "c0": "6586",
            "c1": "Chào bạn! Việc điều trị thuốc trên đái tháo đư...",
            "c2": "Xin chào bác sĩ, toi bị men gan tang cao dai t..."
          },
          {
            "c0": "2963",
            "c1": "Chào bạn! Để trả lời câu hỏi trên, mình xin đư...",
            "c2": "Chào bác sĩ! Dạo gần đây cháu bị nổi hạch vùng..."
          },
          {
            "c0": "3454",
            "c1": "Chào bạn! Chu kỳ kinh nguyệt không đều ở tuổi ...",
            "c2": "Bác sĩ ơi con hiện đang 14 tuổi, bị trễ kinh 1..."
          },
          {
            "c0": "4861",
            "c1": "Chào bạn, Để trả lời câu hỏi trên, bác sĩ xin ...",
            "c2": "Chào bác sĩ, Em mới có bầu mà họng của em bị đ..."
          },
          {
            "c0": "457",
            "c1": "Chào bạn, Để trả lời câu hỏi trên, bác sĩ xin ...",
            "c2": "Chào bác sĩ, Em đi khám bệnh và chụp cắt lớp, ..."
          },
          {
            "c0": "3715",
            "c1": "Chào bạn, xin được giải đáp câu hỏi “Trẻ 10 tu...",
            "c2": "Em chào bác sĩ. Bác sĩ cho em hỏi chút, con em..."
          },
          {
            "c0": "6532",
            "c1": "Chào bạn, Như bạn nói thì khi hút thuốc lá bạn...",
            "c2": "Xin chào bác sĩ, cho em hỏi sao mỗi khj e hút ..."
          },
          {
            "c0": "3145",
            "c1": "Cảm ơn bạn đã tin tưởng AI-Doctor. Trân trọng!",
            "c2": "Em bị tăng Progesterone lên thành 0,239, còn c..."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Conclusion",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "The raw dataset has:\n* **Total samples:** 9,335\n* **Total features (columns):** 2\n  * **answer:**\n    * Type: Text (`string`)\n    * Description: The medical response provided by a doctor addressing the patient's inquiry.\n  * **question:**\n    * Type: Text (`string`)\n    * Description: The patient's medical question describing symptoms, conditions, or requests for medical advice."
      },
      {
        "type": "heading",
        "text": "01.2 - Data quality check",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "1. Check missing and whitespace-only values\n2. Check duplicate samples across `question`, `answer`, and full Q&A pairs\n3. Perform LLM-assisted specialty labeling and filter out non-medical (`UNKNOWN`) records"
      },
      {
        "type": "heading",
        "text": "01.2.1 - Missing rate",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Both `question` and `answer` columns contain **0 missing (`NaN`) or whitespace-only rows** (0.0000%). Therefore, no missing-value imputation or row removal is required at the raw ingestion stage."
      },
      {
        "type": "output",
        "content": "Total rows with NaN or whitespace-only values: 0 (0.0000%)"
      },
      {
        "type": "heading",
        "text": "01.2.2 - Check duplicate samples",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "After normalizing text (`strip().lower()`), we inspect duplicate records across three scopes (counting redundant extra rows via `keep=\"first\"`, whereas the group inspection preview below includes all rows within repeated groups via `keep=False`):\n- **Duplicate `question`:** 6 extra duplicate rows (multiple answers or repeated submissions for the same normalized question).\n- **Duplicate `answer`:** 150 extra duplicate rows (often standardized doctor greetings or template responses).\n- **Exact duplicate Q&A pairs:** 3 extra duplicate rows.\n\nTo avoid duplicate queries biasing downstream modeling while preserving distinct clinical questions that share template doctor answers, we deduplicate by keeping the first occurrence of each normalized `question`, resulting in **9,329 unique records** (`df_clean`)."
      },
      {
        "type": "output",
        "content": "Initial: 9,335 rows | Duplicate question: 6 | Duplicate answer: 150 | Exact Q&A duplicate: 3 | Remaining (df_clean): 9,329 rows"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-01.png",
        "alt": "Bar chart on a log scale comparing duplicate question (6), duplicate answer (150) and exact Q&A duplicate (3) row counts.",
        "caption": "Duplicate row counts by field (log scale)."
      },
      {
        "type": "markdown",
        "content": "**1. Duplicate question (12 total rows in repeated groups)**"
      },
      {
        "type": "table",
        "caption": "Duplicate question groups found during inspection.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "row_idx",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "question"
          },
          {
            "key": "c3",
            "label": "answer"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "6032",
            "c2": "chào bác sĩ cho e hỏi thai 35w2 ngày bé 2kg1 c...",
            "c3": "chào bạn: trường hợp của bạn khá phức tạp! như..."
          },
          {
            "c0": "1",
            "c1": "6041",
            "c2": "chào bác sĩ cho e hỏi thai 35w2 ngày bé 2kg1 c...",
            "c3": "chào bạn: bạn như vậy có nguy cơ bị tiền sản g..."
          },
          {
            "c0": "2",
            "c1": "4528",
            "c2": "Chào bác sĩ. Em có đi cắt bao quy đầu ở một ph...",
            "c3": "Chào bạn!\\nTrước hết, cảm ơn bạn đã chia sẻ bă..."
          },
          {
            "c0": "3",
            "c1": "4633",
            "c2": "Chào bác sĩ. Em có đi cắt bao quy đầu ở một ph...",
            "c3": "Chào bạn!\\nTrước hết, cảm ơn bạn đã chia sẻ bă..."
          },
          {
            "c0": "4",
            "c1": "1952",
            "c2": "Kết quả xét nghiệm gan Anti HBs - Positive 769...",
            "c3": "Chào bạn, xin được giải thích ý nghĩa 2 kết qu..."
          },
          {
            "c0": "5",
            "c1": "2119",
            "c2": "Kết quả xét nghiệm gan Anti HBs - Positive 769...",
            "c3": "Chào bạn, xin được giải thích ý nghĩa 2 kết qu..."
          },
          {
            "c0": "6",
            "c1": "8199",
            "c2": "Tôi hay bị đau ở ngực,thường xuyên bị khó thở,...",
            "c3": "Chào bạn!\\nĐau ngực thường xuyên và khó thở, h..."
          },
          {
            "c0": "7",
            "c1": "9181",
            "c2": "Tôi hay bị đau ở ngực,thường xuyên bị khó thở,...",
            "c3": "Chào bạn!\\nĐau ngực thường xuyên và khó thở, h..."
          },
          {
            "c0": "8",
            "c1": "6548",
            "c2": "Xin chào bác sĩ,\\nE muốn hỏi là lưỡi e bị trắn...",
            "c3": "Chào bạn\\nVới thông tin bạn đưa ra thì chúng t..."
          },
          {
            "c0": "9",
            "c1": "6673",
            "c2": "Xin chào bác sĩ,\\nE muốn hỏi là lưỡi e bị trắn...",
            "c3": "Có thể em đang bị viêm hệ thống amidan vung họ..."
          },
          {
            "c0": "10",
            "c1": "7933",
            "c2": "Xin chào bác sĩ,\\nE mới sinh cháu được hai tha...",
            "c3": "Chào bạn \\nTình trạng của bạn có thể là do tắc..."
          },
          {
            "c0": "11",
            "c1": "8481",
            "c2": "Xin chào bác sĩ,\\nE mới sinh cháu được hai tha...",
            "c3": "Chào bạn\\nBạn nên thường xuyên cho trẻ bú và đ..."
          }
        ]
      },
      {
        "type": "markdown",
        "content": "**2. Duplicate answer (194 total rows in repeated groups)**"
      },
      {
        "type": "table",
        "caption": "Duplicate answer groups found during inspection (first 12 rows).",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "row_idx",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "question"
          },
          {
            "key": "c3",
            "label": "answer"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "4161",
            "c2": "Trẻ bao nhiêu tuổi thì ghép được tế bào gốc (b...",
            "c3": "BS Bùi Thị Phương Hoa - Bác sĩ tư vấn di truyề..."
          },
          {
            "c0": "1",
            "c1": "4567",
            "c2": "Chào bác sĩ ạ, em đi điện di huyết sắc tố của ...",
            "c3": "BS Bùi Thị Phương Hoa - Bác sĩ tư vấn di truyề..."
          },
          {
            "c0": "2",
            "c1": "9107",
            "c2": "Xin chào bác sĩ,tôi xin phép hỏi bác sỉ. Tôi n...",
            "c3": "Chào bác !\\nCó nhiều nguyên nhân khác nhau gây..."
          },
          {
            "c0": "3",
            "c1": "7296",
            "c2": "Xin chào bác sĩ,tôi chạy bộ mỗi buỗi chiều kho...",
            "c3": "Chào bác !\\nCó nhiều nguyên nhân khác nhau gây..."
          },
          {
            "c0": "4",
            "c1": "4653",
            "c2": "Em chào bác sĩ! Em bị liệt dây thần kinh 7 ngo...",
            "c3": "Chào bạn!"
          },
          {
            "c0": "5",
            "c1": "2843",
            "c2": "Chào bác sĩ!\\nEm hay bị đau đầu bên phải phía ...",
            "c3": "Chào bạn!"
          },
          {
            "c0": "6",
            "c1": "2664",
            "c2": "Xin chào bác sĩ!\\nEm thắc mắc về vấn đề sinh t...",
            "c3": "Chào bạn!"
          },
          {
            "c0": "7",
            "c1": "4656",
            "c2": "Em chào bác sĩ! Em đẻ mổ năm 2012, gần đây vết...",
            "c3": "Chào bạn!"
          },
          {
            "c0": "8",
            "c1": "3334",
            "c2": "Em chào bác sĩ! Em có cảm giác nóng, đau vùng ...",
            "c3": "Chào bạn!"
          },
          {
            "c0": "9",
            "c1": "1786",
            "c2": "Chào bác sĩ! Cháu đi khám xét nghiệm nước tiểu...",
            "c3": "Chào bạn!\\nCảm ơn bạn đã tin tưởng và gửi câu ..."
          },
          {
            "c0": "10",
            "c1": "1713",
            "c2": "Chào bác sĩ! Mẹ cháu năm nay 47 tuổi. Mẹ cháu ...",
            "c3": "Chào bạn!\\nCảm ơn bạn đã tin tưởng và gửi câu ..."
          },
          {
            "c0": "11",
            "c1": "1804",
            "c2": "Xin chào bác sĩ! Em bị đau bụng dưới, đôi lúc ...",
            "c3": "Chào bạn!\\nCảm ơn bạn đã tin tưởng và gửi câu ..."
          }
        ]
      },
      {
        "type": "markdown",
        "content": "**3. Exact Q&A duplicates (6 total rows in repeated groups)**"
      },
      {
        "type": "table",
        "caption": "Exact duplicate question-answer pairs found during inspection.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "row_idx",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "question"
          },
          {
            "key": "c3",
            "label": "answer"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "4528",
            "c2": "Chào bác sĩ. Em có đi cắt bao quy đầu ở một ph...",
            "c3": "Chào bạn!\\nTrước hết, cảm ơn bạn đã chia sẻ bă..."
          },
          {
            "c0": "1",
            "c1": "4633",
            "c2": "Chào bác sĩ. Em có đi cắt bao quy đầu ở một ph...",
            "c3": "Chào bạn!\\nTrước hết, cảm ơn bạn đã chia sẻ bă..."
          },
          {
            "c0": "2",
            "c1": "1952",
            "c2": "Kết quả xét nghiệm gan Anti HBs - Positive 769...",
            "c3": "Chào bạn, xin được giải thích ý nghĩa 2 kết qu..."
          },
          {
            "c0": "3",
            "c1": "2119",
            "c2": "Kết quả xét nghiệm gan Anti HBs - Positive 769...",
            "c3": "Chào bạn, xin được giải thích ý nghĩa 2 kết qu..."
          },
          {
            "c0": "4",
            "c1": "8199",
            "c2": "Tôi hay bị đau ở ngực,thường xuyên bị khó thở,...",
            "c3": "Chào bạn!\\nĐau ngực thường xuyên và khó thở, h..."
          },
          {
            "c0": "5",
            "c1": "9181",
            "c2": "Tôi hay bị đau ở ngực,thường xuyên bị khó thở,...",
            "c3": "Chào bạn!\\nĐau ngực thường xuyên và khó thở, h..."
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.2.3 - LLM-assisted specialty labeling & UNKNOWN filtering",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Since the raw dataset does not include ground-truth medical department labels, we use `deepseek-chat` with structured JSON output and line-by-line JSONL checkpointing to map each Q&A pair to an official hospital specialty from `umc_hcmc_departments.csv` (or `UNKNOWN` if the entry contains no medical content, such as greetings, thank-you notes, or ambiguous queries).\n\nWe then run a strict taxonomy-validation check over `df_labeled[\"llm_label\"]` (normalizing whitespace and checking membership against `ALLOWED_LABELS`) to verify schema compliance and catch any out-of-taxonomy or malformed strings before filtering.\n\nOut of 9,329 cleaned rows, **0 invalid labels** (0 out-of-taxonomy values) and **33 `UNKNOWN` rows** are identified and removed, leaving **9,296 valid labeled records (`df_valid`)** across **43 distinct specialties**."
      },
      {
        "type": "output",
        "content": "Bypassed LLM labeling (RUN_LLM_LABELING = False).\nLoaded existing labeled data from: /content/drive/MyDrive/Data Analysis/vietnamese_medical_qa_labeled.csv (9,329 rows)"
      },
      {
        "type": "table",
        "caption": "First 5 labeled records (df_labeled).",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "qa_id",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "answer"
          },
          {
            "key": "c3",
            "label": "question"
          },
          {
            "key": "c4",
            "label": "llm_label"
          },
          {
            "key": "c5",
            "label": "llm_slug"
          },
          {
            "key": "c6",
            "label": "reason"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "1",
            "c2": "Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xin...",
            "c3": "Chào bác sĩ,\\nRăng cháu hiện tại có mủ ở dưới ...",
            "c4": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c5": "khoa-phau-thuat-ham-mat-rang-ham-mat",
            "c6": "Câu hỏi về triệu chứng răng miệng (mủ dưới lợi..."
          },
          {
            "c0": "1",
            "c1": "2",
            "c2": "Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xin...",
            "c3": "Chào bác sĩ,\\nEm thấy mặt dưới, phía cuống lưỡ...",
            "c4": "Khoa Tai Mũi Họng",
            "c5": "khoa-tai-mui-hong",
            "c6": "Câu hỏi về triệu chứng ở lưỡi, bác sĩ khuyên k..."
          },
          {
            "c0": "2",
            "c1": "3",
            "c2": "Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xin...",
            "c3": "Chào bác sĩ,\\nTừ tháng 4/2020, em mới xuất hiệ...",
            "c4": "Khoa Tai Mũi Họng",
            "c5": "khoa-tai-mui-hong",
            "c6": "Câu hỏi về viêm amidan tái phát, sốt, mủ và ng..."
          },
          {
            "c0": "3",
            "c1": "4",
            "c2": "Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xin...",
            "c3": "Chào bác sĩ,\\nDạo gần đây, mỗi tối ngủ con hay...",
            "c4": "Khoa Tai Mũi Họng",
            "c5": "khoa-tai-mui-hong",
            "c6": "Câu hỏi về nghẹt mũi, vướng họng và được bác s..."
          },
          {
            "c0": "4",
            "c1": "5",
            "c2": "Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xin...",
            "c3": "Chào bác sĩ,\\nEm bị tăng tiết mồ hôi, nhất là ...",
            "c4": "Khoa Lồng ngực - Mạch máu",
            "c5": "khoa-long-nguc-mach-mau",
            "c6": "Câu hỏi về tăng tiết mồ hôi và điều trị, bác s..."
          }
        ]
      },
      {
        "type": "output",
        "content": "Invalid labels count: 0"
      },
      {
        "type": "output",
        "content": "Initial total: 9,329 rows\nFiltered out UNKNOWN: 33 rows\nRemaining valid records (df_valid): 9,296 rows\n\n=== SAMPLE UNKNOWN ROWS ==="
      },
      {
        "type": "table",
        "caption": "Sample records removed as UNKNOWN.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "qa_id",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "answer"
          },
          {
            "key": "c3",
            "label": "question"
          },
          {
            "key": "c4",
            "label": "llm_label"
          },
          {
            "key": "c5",
            "label": "llm_slug"
          },
          {
            "key": "c6",
            "label": "reason"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "2214",
            "c2": "Chào bạn! Với câu hỏi: “Phát hiện bệnh lý nguy...",
            "c3": "Xin chào bác sĩ! Cho em hỏi: Nếu phát hiện bện...",
            "c4": "UNKNOWN",
            "c5": "unknown",
            "c6": "Câu hỏi mang tính tư vấn chung về xử lý khi ph..."
          },
          {
            "c0": "1",
            "c1": "2357",
            "c2": "Chào em. Nước giặt là một chất ăn mòn. Nếu em ...",
            "c3": "Chào bác sĩ, vừa nãy em đi tắm, em súc miệng n...",
            "c4": "UNKNOWN",
            "c5": "unknown",
            "c6": "Tư vấn về sự cố súc miệng nhầm nước giặt, liên..."
          },
          {
            "c0": "2",
            "c1": "2899",
            "c2": "Cảm ơn bạn đã tin tưởng AI-Doctor. Rất mong có...",
            "c3": "Cho em hỏi, mang thai 3 tháng có thể sử dụng t...",
            "c4": "UNKNOWN",
            "c5": "unknown",
            "c6": "Câu hỏi về dùng thuốc khi mang thai bị viêm ph..."
          },
          {
            "c0": "3",
            "c1": "3237",
            "c2": "Chào bạn!\\nTrong trường hợp bạn hết hạn gói dị...",
            "c3": "Chào bác sĩ. Khi hết hạn gói dịch vụ đã mua nh...",
            "c4": "UNKNOWN",
            "c5": "unknown",
            "c6": "Câu hỏi về gia hạn hợp đồng lưu trữ tế bào gốc..."
          },
          {
            "c0": "4",
            "c1": "3239",
            "c2": "Chào bạn. Những thông tin về khách hàng và mẫu...",
            "c3": "Những ai được phép biết các thông tin về mẫu t...",
            "c4": "UNKNOWN",
            "c5": "unknown",
            "c6": "Câu hỏi về bảo mật thông tin mẫu tế bào gốc dâ..."
          }
        ]
      },
      {
        "type": "output",
        "content": "Saved valid dataset (no UNKNOWN) to: /content/drive/MyDrive/Data Analysis/vietnamese_medical_qa_labeled_no_unknown.csv"
      },
      {
        "type": "heading",
        "text": "01.3 - Categorical column: Medical Specialty (llm_label)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "After removing `UNKNOWN` records, `df_eda` contains **9,296 samples across 43 distinct medical specialties** with zero missing values:\n* **Top specialties:** *Khoa Da liễu - Thẩm mỹ da* leads with 897 samples (9.65%), followed by *Khoa Thần kinh* (883, 9.50%), *Khoa Phụ sản* (853, 9.18%), *Khoa Tai Mũi Họng* (766, 8.24%), and *Khoa Tiết niệu* (578, 6.22%).\n* **Long-tail imbalance:** Highly specialized departments at the tail (such as *Khoa Thăm dò chức năng hô hấp* with 3 samples, *Khoa Tim mạch can thiệp* with 2, and *Khoa Giải phẫu bệnh* with 1) have very few records, which must be filtered prior to 2-stage stratified train/validation/test splitting."
      },
      {
        "type": "output",
        "content": "Shape: (9296, 6)\nColumns: ['qa_id', 'answer', 'question', 'llm_label', 'llm_slug', 'reason']\n\nMissing values:\nqa_id        0\nanswer       0\nquestion     0\nllm_label    0\nllm_slug     0\nreason       0\ndtype: int64\n\nTotal unique specialties: 43\n                             llm_label  count  pct\n             Khoa Da liễu - Thẩm mỹ da    897 9.65\n                        Khoa Thần kinh    883 9.50\n                          Khoa Phụ sản    853 9.18\n                     Khoa Tai Mũi Họng    766 8.24\n                        Khoa Tiết niệu    578 6.22\n                         Khoa Tiêu hoá    557 5.99\n                              Khoa Nhi    546 5.87\n             Khoa Dinh dưỡng, Tiết chế    536 5.77\nKhoa Phẫu thuật Hàm mặt - Răng hàm mặt    428 4.60\n                         Khoa Nội tiết    390 4.20\n                              Khoa Mắt    374 4.02\n                           Khoa Hô hấp    372 4.00\n                       Khoa Xét nghiệm    258 2.78\n                Khoa Nội cơ xương khớp    231 2.48\n                     Khoa Nội Tim mạch    228 2.45\n                        Khoa Khám bệnh    187 2.01\n                             Khoa Dược    183 1.97\n           Khoa Chấn thương chỉnh hình    140 1.51\n               Khoa Chẩn đoán hình ảnh    111 1.19\n         Khoa Nội thận - Thận nhân tạo     95 1.02\n                 Khoa Gây mê - Hồi sức     79 0.85\n             Khoa Hậu môn - Trực tràng     76 0.82\n                          Khoa Cấp cứu     62 0.67\n               Khoa Phục hồi chức năng     58 0.62\n            Khoa Kiểm soát nhiễm khuẩn     54 0.58\n                          Khoa Sơ sinh     47 0.51\n                         Khoa Tuyến vú     46 0.49\n               Khoa Tạo hình - Thẩm mỹ     42 0.45\n                  Khoa Ngoại Thần kinh     41 0.44\n                   Khoa Ngoại Tiêu hoá     33 0.35\n             Khoa Lồng ngực - Mạch máu     33 0.35\n                  Khoa Hoá trị ung thư     27 0.29\n            Khoa Ngoại Gan - Mật - Tuỵ     19 0.20\n                          Khoa Nội soi     14 0.15\n                          Khoa Vi sinh     11 0.12\n                  Khoa Y học cổ truyền     11 0.12\n                 Khoa Hồi sức tích cực     11 0.12\n          Khoa Lão - Chăm sóc giảm nhẹ      5 0.05\n       Khoa Khám sức khoẻ theo yêu cầu      5 0.05\n         Khoa Thăm dò chức năng hô hấp      3 0.03\n              Khoa Phẫu thuật Tim mạch      3 0.03\n               Khoa Tim mạch can thiệp      2 0.02\n                   Khoa Giải phẫu bệnh      1 0.01\n\nRemaining UNKNOWN rows: 0"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-02.png",
        "alt": "Horizontal bar chart of the 15 largest medical specialties by question count, led by Khoa Da liễu - Thẩm mỹ da with 897 samples.",
        "caption": "Top 15 medical specialties by question count."
      },
      {
        "type": "heading",
        "text": "01.4 - Text length analysis: Word Count & Character Length",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "Both `question` and `answer` distributions are heavily right-skewed:\n* **Word Count:** `question` has a median of **54 words** (mean 63.8, range 3–1,451), while `answer` is roughly twice as long with a median of **102 words** (mean 131.8, range 1–2,000).\n* **Character Length:** `question` has a median of **228 characters** (mean 271.3, max 6,166), whereas `answer` has a median of **455 characters** (mean 592.7, max 9,037).\n* **Extreme short/long records:** Inspecting the top 5 shortest and longest entries reveals ultra-short greetings (e.g., `'Chào Em!'`) at the lower extreme and detailed multi-symptom case histories or comprehensive medical explanations at the upper tail."
      },
      {
        "type": "heading",
        "text": "01.4.1 - Word count distribution",
        "level": 4
      },
      {
        "type": "figure",
        "src": "figures/text/fig-03.png",
        "alt": "Histogram with a KDE curve of question word counts; the distribution is strongly right-skewed with a median of 54 words.",
        "caption": "Word count distribution of the question column (median 54 words)."
      },
      {
        "type": "output",
        "content": "[question] min=3 | median=54 | mean=63.8 | max=1,451"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-04.png",
        "alt": "Histogram with a KDE curve of answer word counts; answer texts are roughly twice as long as questions, with a median of 102 words.",
        "caption": "Word count distribution of the answer column (median 102 words)."
      },
      {
        "type": "output",
        "content": "[answer] min=1 | median=102 | mean=131.8 | max=2,000"
      },
      {
        "type": "heading",
        "text": "01.4.2 - Character length distribution & extreme examples",
        "level": 4
      },
      {
        "type": "figure",
        "src": "figures/text/fig-05.png",
        "alt": "Histogram with a KDE curve of question character lengths, right-skewed with a median of 228 characters.",
        "caption": "Character length distribution of the question column (median 228 characters)."
      },
      {
        "type": "output",
        "content": "[question] min=12 | median=228 | mean=271.3 | max=6,166"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-06.png",
        "alt": "Histogram with a KDE curve of answer character lengths, right-skewed with a median of 455 characters.",
        "caption": "Character length distribution of the answer column (median 455 characters)."
      },
      {
        "type": "output",
        "content": "[answer] min=8 | median=455 | mean=592.7 | max=9,037"
      },
      {
        "type": "markdown",
        "content": "**Column `question` — character length extremes**"
      },
      {
        "type": "table",
        "caption": "Five shortest and five longest patient questions.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "group"
          },
          {
            "key": "c2",
            "label": "rank",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "idx",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "length",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "text"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "Top 5 Shortest",
            "c2": "1",
            "c3": "770",
            "c4": "12",
            "c5": "'Chào bác sĩ,'"
          },
          {
            "c0": "1",
            "c1": "Top 5 Shortest",
            "c2": "2",
            "c3": "6385",
            "c4": "31",
            "c5": "'Lam gj khj con tre bieng an bs?'"
          },
          {
            "c0": "2",
            "c1": "Top 5 Shortest",
            "c2": "3",
            "c3": "6850",
            "c4": "32",
            "c5": "'Làm thế nào khi bị chảy máu mũi?'"
          },
          {
            "c0": "3",
            "c1": "Top 5 Shortest",
            "c2": "4",
            "c3": "7451",
            "c4": "33",
            "c5": "'Xin chào bác sĩ,\\nTôi bị tiểu buốt'"
          },
          {
            "c0": "4",
            "c1": "Top 5 Shortest",
            "c2": "5",
            "c3": "8389",
            "c4": "38",
            "c5": "'Toi bi đấu Khop gọi uống thuộc gì'"
          },
          {
            "c0": "5",
            "c1": "Top 5 Longest",
            "c2": "1",
            "c3": "3915",
            "c4": "6166",
            "c5": "'Chào bác sĩ. Cho em hỏi sau khi quan hệ không..."
          },
          {
            "c0": "6",
            "c1": "Top 5 Longest",
            "c2": "2",
            "c3": "4743",
            "c4": "5424",
            "c5": "'Cho em hỏi, em quan hệ xong uống thuốc tránh ..."
          },
          {
            "c0": "7",
            "c1": "Top 5 Longest",
            "c2": "3",
            "c3": "3002",
            "c4": "2948",
            "c5": "'Chào bác sĩ! Sau quan hệ bạn nam nói không xu..."
          },
          {
            "c0": "8",
            "c1": "Top 5 Longest",
            "c2": "4",
            "c3": "3895",
            "c4": "2725",
            "c5": "'Chào bác sĩ. Người yêu mình vừa hết kinh được..."
          },
          {
            "c0": "9",
            "c1": "Top 5 Longest",
            "c2": "5",
            "c3": "8459",
            "c4": "2668",
            "c5": "'Xin chào bác sĩ,\\nEm năm nay 23t . Cao 1m67 n..."
          }
        ]
      },
      {
        "type": "markdown",
        "content": "**Column `answer` — character length extremes**"
      },
      {
        "type": "table",
        "caption": "Five shortest and five longest doctor answers.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "group"
          },
          {
            "key": "c2",
            "label": "rank",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "idx",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "length",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "text"
          }
        ],
        "rows": [
          {
            "c0": "0",
            "c1": "Top 5 Shortest",
            "c2": "1",
            "c3": "1969",
            "c4": "8",
            "c5": "'Chào Em!'"
          },
          {
            "c0": "1",
            "c1": "Top 5 Shortest",
            "c2": "2",
            "c3": "3034",
            "c4": "8",
            "c5": "'Chào em!'"
          },
          {
            "c0": "2",
            "c1": "Top 5 Shortest",
            "c2": "3",
            "c3": "3084",
            "c4": "8",
            "c5": "'Chào bạn'"
          },
          {
            "c0": "3",
            "c1": "Top 5 Shortest",
            "c2": "4",
            "c3": "3295",
            "c4": "8",
            "c5": "'Chào em!'"
          },
          {
            "c0": "4",
            "c1": "Top 5 Shortest",
            "c2": "5",
            "c3": "3569",
            "c4": "8",
            "c5": "'Chào em!'"
          },
          {
            "c0": "5",
            "c1": "Top 5 Longest",
            "c2": "1",
            "c3": "4973",
            "c4": "9037",
            "c5": "'Chào bạn,\\nVới câu hỏi: \"Nhức đầu liền 3 ngày..."
          },
          {
            "c0": "6",
            "c1": "Top 5 Longest",
            "c2": "2",
            "c3": "6929",
            "c4": "9037",
            "c5": "'Chào bạn.\\n\\nTriệu chứng bệnh lậu ở nam giới:..."
          },
          {
            "c0": "7",
            "c1": "Top 5 Longest",
            "c2": "3",
            "c3": "962",
            "c4": "7621",
            "c5": "'Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ gi..."
          },
          {
            "c0": "8",
            "c1": "Top 5 Longest",
            "c2": "4",
            "c3": "477",
            "c4": "7263",
            "c5": "'Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ gi..."
          },
          {
            "c0": "9",
            "c1": "Top 5 Longest",
            "c2": "5",
            "c3": "716",
            "c4": "6983",
            "c5": "'Chào bạn,\\nĐể trả lời câu hỏi trên, bác sĩ xi..."
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.5 - Lexical & NLP Exploratory Analysis",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "1. Multi-word stop word density and top stop words across `question` and `answer`\n2. Most frequent content words after stop word removal\n3. Vocabulary richness (unique words and Type-Token Ratio) per specialty\n4. Top domain keywords, unigram TF-IDF, and bigram TF-IDF across the top 6 specialties\n5. Inter-specialty cosine similarity matrix"
      },
      {
        "type": "heading",
        "text": "01.5.1 - Stop word analysis",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Using longest-match-first phrase matching against the Vietnamese stop word list (`1,942` single- and multi-word entries), stop words account for roughly **50% of tokens in `question`** and **45% of tokens in `answer`**. Conversational pronouns and polite particles (*bác*, *em*, *có*, *không*, *ạ*, *xin*, *tôi*, *hỏi*) dominate `question`, reflecting the patient-to-doctor consultation format."
      },
      {
        "type": "output",
        "content": "Loaded 1,942 stop words from stopwords_df (column 'stopword', max phrase length = 4 tokens).\n\n--- Stop Word Ratio Summary (sw_ratio) ---\n                 mean      50%        std       max\nq_sw_count  31.077883  26.0000  23.897012  744.0000\nq_sw_ratio   0.481500   0.4921   0.097605    0.8000\na_sw_count  56.901893  45.0000  48.085307  827.0000\na_sw_ratio   0.441546   0.4416   0.065581    0.7143\n\nTop 15 Stop Words in QUESTION:\nstop_word  count\n      bác  21033\n       em  17281\n       có  10310\n       bị   9845\n    không   8229\n       và   7985\n      cho   7319\n        ạ   7126\n      xin   6511\n      tôi   6261\n      hỏi   5938\n   cảm ơn   5347\n       là   4628\n      thì   4175\n     được   3745\n\nTop 15 Stop Words in ANSWER:\nstop_word  count\n      bạn  27216\n       và  16413\n       có  12151\n       để  11093\n      các  10989\n   có thể  10975\n       là  10231\n      của   9620\n      nên   9309\n     điều   7595\n      bác   7591\n    không   7348\n    trong   6646\n      khi   5969\n      cho   5828"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-07.png",
        "alt": "Two horizontal bar charts comparing the 15 most frequent stop words in questions and in answers.",
        "caption": "Top 15 stop words in the question and answer texts."
      },
      {
        "type": "markdown",
        "content": "Sample questions with the highest stop word ratio (length ≥ 3 tokens):"
      },
      {
        "type": "table",
        "caption": "Questions with the highest proportion of stop-word tokens.",
        "columns": [
          {
            "key": "c0",
            "label": "",
            "align": "right"
          },
          {
            "key": "c1",
            "label": "qa_id",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "question"
          },
          {
            "key": "c3",
            "label": "llm_label"
          },
          {
            "key": "c4",
            "label": "q_sw_count",
            "align": "right"
          },
          {
            "key": "c5",
            "label": "q_sw_ratio",
            "align": "right"
          },
          {
            "key": "c6",
            "label": "q_sw_list"
          }
        ],
        "rows": [
          {
            "c0": "7508",
            "c1": "7534",
            "c2": "cho mình hỏi là sao mình ăn uống cũng bình thư...",
            "c3": "Khoa Dinh dưỡng, Tiết chế",
            "c4": "12",
            "c5": "0.8000",
            "c6": "[cho, mình, hỏi, là, sao, mình, ăn, cũng, thườ..."
          },
          {
            "c0": "2480",
            "c1": "2483",
            "c2": "Cho con hỏi là viêm cấp tính tế bào nào sẽ tăn...",
            "c3": "Khoa Xét nghiệm",
            "c4": "12",
            "c5": "0.8000",
            "c6": "[cho, con, hỏi, là, cấp, tính, nào, sẽ, tăng, ..."
          },
          {
            "c0": "5093",
            "c1": "5102",
            "c2": "Cho tôi hỏi là khi bị nuốt phải con ruồi thì t...",
            "c3": "Khoa Tiêu hoá",
            "c4": "12",
            "c5": "0.8000",
            "c6": "[cho, tôi, hỏi, là, khi, bị, phải, con, thì, t..."
          },
          {
            "c0": "7370",
            "c1": "7396",
            "c2": "Xin chào bác sĩ,\\nĐã có hỏi nhưng chưa thấy bá...",
            "c3": "Khoa Sơ sinh",
            "c4": "11",
            "c5": "0.7857",
            "c6": "[xin, bác, đã, có, hỏi, nhưng, chưa, thấy, bác..."
          },
          {
            "c0": "2544",
            "c1": "2547",
            "c2": "Em bị gãy răng nhưng chiếc răng gãy ra vẫn còn...",
            "c3": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c4": "21",
            "c5": "0.7778",
            "c6": "[em, bị, răng, nhưng, chiếc, răng, ra, vẫn, cò..."
          },
          {
            "c0": "3370",
            "c1": "3377",
            "c2": "Chào bác sĩ, em đang bị cây răng cùng mọc từ h...",
            "c3": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c4": "17",
            "c5": "0.7727",
            "c6": "[bác, em, đang, bị, cây, răng, cùng, từ, trên,..."
          },
          {
            "c0": "3499",
            "c1": "3506",
            "c2": "Tôi mới nhổ răng khôn, vậy sau bao lâu thì tôi...",
            "c3": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c4": "10",
            "c5": "0.7692",
            "c6": "[tôi, mới, răng, vậy, sau, bao lâu, thì, tôi, ..."
          },
          {
            "c0": "8598",
            "c1": "8629",
            "c2": "Xin chào bác sĩ,em dễ bị say xe ạ,có cách nào ...",
            "c3": "Khoa Dược",
            "c4": "13",
            "c5": "0.7647",
            "c6": "[xin, bác, em, dễ, bị, ạ, có, cách, nào, cho, ..."
          },
          {
            "c0": "5969",
            "c1": "5982",
            "c2": "bác sĩ cho em hỏi bé nhà em bị nổi đỏ trên tay...",
            "c3": "Khoa Nhi",
            "c4": "16",
            "c5": "0.7619",
            "c6": "[bác, cho, em, hỏi, nhà, em, bị, trên, tay, vậ..."
          },
          {
            "c0": "8310",
            "c1": "8338",
            "c2": "Tôi bị viêm họng mãn có cách nào chưa khỏi khô...",
            "c3": "Khoa Tai Mũi Họng",
            "c4": "9",
            "c5": "0.7500",
            "c6": "[tôi, bị, có, cách, nào, chưa, khỏi, không, ạ]"
          }
        ]
      },
      {
        "type": "heading",
        "text": "01.5.2 - Top content words after stop word removal",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "After removing multi-word stop words and pure digits, high-frequency tokens still include domain-specific conversational greetings (*chào*, *bác sĩ*, *tư vấn*) alongside core clinical terms (*đau*, *bệnh*, *thuốc*, *uống*, *viêm*, *khám*, *triệu chứng*). Consequently, adding conversational filler phrases to a custom stop word set (`custom_stop_words`) is helpful when extracting discriminative specialty keywords."
      },
      {
        "type": "output",
        "content": "Top 15 Content Words After Stop Word Removal (QUESTION):\n word  count\n   sĩ  20603\n chào   8199\n cháu   6017\n  đau   4103\n   đi   3467\n bệnh   3437\nthuốc   3280\n   tư   3157\n  vấn   3015\n uống   2917\n    e   2707\n mong   2420\n   bé   2240\n  trị   2093\n giúp   1961\n\nTop 15 Content Words After Stop Word Removal (ANSWER):\n word  count\n bệnh  12000\n chào   9377\n  trị   7183\n   sĩ   6604\nthuốc   6220\n khám   6121\n nhân   5165\n viêm   4939\n  đau   4429\n   bé   4339\nchứng   4217\n   đi   4187\n  hợp   4060\n uống   4030\n sinh   3983"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-08.png",
        "alt": "Two horizontal bar charts comparing the 15 most frequent content words in questions and answers after stop-word removal.",
        "caption": "Top 15 content words after multi-word stop-word removal."
      },
      {
        "type": "heading",
        "text": "01.5.3 - Vocabulary richness per specialty",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Measuring unique vocabulary size and Type-Token Ratio (TTR) across specialties shows that high-volume general departments (*Khoa Da liễu - Thẩm mỹ da*, *Khoa Khám bệnh*, *Khoa Dinh dưỡng, Tiết chế*) span broad symptom and lifestyle vocabularies, whereas smaller specialized departments exhibit higher TTR due to lower sample volume."
      },
      {
        "type": "figure",
        "src": "figures/text/fig-09.png",
        "alt": "Horizontal bar chart of the number of unique content words per medical specialty, ordered from the largest to the smallest vocabulary.",
        "caption": "Vocabulary richness (unique content words) by specialty."
      },
      {
        "type": "output",
        "content": "Vocabulary Richness Summary Table by Specialty:\n                             llm_label  qa_count  unique_words  total_words    ttr\n             Khoa Da liễu - Thẩm mỹ da       897          3378        88173 0.0383\n             Khoa Dinh dưỡng, Tiết chế       536          3135        59558 0.0526\n                          Khoa Phụ sản       853          3046        78280 0.0389\n                        Khoa Thần kinh       883          2923        87862 0.0333\n                              Khoa Nhi       546          2876        55548 0.0518\n                         Khoa Tiêu hoá       557          2513        51185 0.0491\n                     Khoa Tai Mũi Họng       766          2497        67516 0.0370\n                        Khoa Tiết niệu       578          2364        53553 0.0441\n                         Khoa Nội tiết       390          2149        35899 0.0599\n                       Khoa Xét nghiệm       258          1901        25942 0.0733\n                           Khoa Hô hấp       372          1824        33919 0.0538\n                Khoa Nội cơ xương khớp       231          1807        21335 0.0847\nKhoa Phẫu thuật Hàm mặt - Răng hàm mặt       428          1767        29913 0.0591\n                     Khoa Nội Tim mạch       228          1749        21180 0.0826\n                             Khoa Dược       183          1693        15778 0.1073\n                        Khoa Khám bệnh       187          1681        16731 0.1005\n                              Khoa Mắt       374          1540        25756 0.0598\n                          Khoa Cấp cứu        62          1194         8451 0.1413\n           Khoa Chấn thương chỉnh hình       140          1190        10208 0.1166\n                 Khoa Gây mê - Hồi sức        79          1078        11637 0.0926\n             Khoa Hậu môn - Trực tràng        76          1041         6518 0.1597\n               Khoa Chẩn đoán hình ảnh       111          1012        11048 0.0916\n         Khoa Nội thận - Thận nhân tạo        95           965         8259 0.1168\n                          Khoa Sơ sinh        47           939         4565 0.2057\n               Khoa Phục hồi chức năng        58           900         5722 0.1573\n            Khoa Kiểm soát nhiễm khuẩn        54           879         4626 0.1900\n                  Khoa Ngoại Thần kinh        41           833         5060 0.1646\n                         Khoa Tuyến vú        46           777         4096 0.1897\n               Khoa Tạo hình - Thẩm mỹ        42           671         3134 0.2141\n             Khoa Lồng ngực - Mạch máu        33           613         3024 0.2027\n                  Khoa Hoá trị ung thư        27           559         2819 0.1983\n                   Khoa Ngoại Tiêu hoá        33           543         2360 0.2301\n                  Khoa Y học cổ truyền        11           538         1373 0.3918\n                 Khoa Hồi sức tích cực        11           427         1332 0.3206\n                          Khoa Nội soi        14           409         1769 0.2312\n            Khoa Ngoại Gan - Mật - Tuỵ        19           373         1455 0.2564\n                          Khoa Vi sinh        11           292         1066 0.2739\n          Khoa Lão - Chăm sóc giảm nhẹ         5           252          473 0.5328\n       Khoa Khám sức khoẻ theo yêu cầu         5           201          414 0.4855\n              Khoa Phẫu thuật Tim mạch         3           134          231 0.5801\n         Khoa Thăm dò chức năng hô hấp         3           103          195 0.5282\n               Khoa Tim mạch can thiệp         2            71          134 0.5299\n                   Khoa Giải phẫu bệnh         1            52           81 0.6420"
      },
      {
        "type": "heading",
        "text": "01.5.4 - Top keywords & TF-IDF analysis for Top 6 specialties",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Comparing raw term frequency, unigram TF-IDF, and bigram TF-IDF across the top 6 departments (*Khoa Da liễu - Thẩm mỹ da*, *Khoa Phụ sản*, *Khoa Tai Mũi Họng*, *Khoa Thần kinh*, *Khoa Khám bệnh*, *Khoa Tiêu hoá*) highlights clear clinical separation—especially with bigrams, which capture Vietnamese multi-syllable medical terms (e.g., *kinh nguyệt*, *mang thai*, *viêm họng*, *đau đầu*, *dạ dày*)."
      },
      {
        "type": "output",
        "content": "Top 6 specialties by sample count: ['Khoa Da liễu - Thẩm mỹ da', 'Khoa Thần kinh', 'Khoa Phụ sản', 'Khoa Tai Mũi Họng', 'Khoa Tiết niệu', 'Khoa Tiêu hoá']"
      },
      {
        "type": "figure",
        "src": "figures/text/fig-10.png",
        "alt": "Grid of six horizontal bar charts showing the 15 most frequent content words for the six largest medical specialties.",
        "caption": "Top 15 raw-frequency content words for the top 6 specialties."
      },
      {
        "type": "figure",
        "src": "figures/text/fig-11.png",
        "alt": "Grid of six horizontal bar charts showing the 15 highest mean unigram TF-IDF terms for the six largest medical specialties.",
        "caption": "Top 15 unigram TF-IDF terms for the top 6 specialties."
      },
      {
        "type": "figure",
        "src": "figures/text/fig-12.png",
        "alt": "Grid of six horizontal bar charts showing the 15 highest mean bigram TF-IDF terms for the six largest medical specialties.",
        "caption": "Top 15 bigram TF-IDF terms for the top 6 specialties."
      },
      {
        "type": "heading",
        "text": "01.5.5 - Inter-specialty cosine similarity",
        "level": 4
      },
      {
        "type": "markdown",
        "content": "Computing pairwise mean cosine similarity across the top 12 specialties shows strong diagonal cohesion (led by *Khoa Mắt* and *Khoa Hô hấp*) and clinically intuitive cross-specialty overlap (most notably *Khoa Tai Mũi Họng* ↔ *Khoa Hô hấp*), whereas broad triage departments like *Khoa Khám bệnh* have lower internal similarity due to diverse symptom coverage."
      },
      {
        "type": "figure",
        "src": "figures/text/fig-13.png",
        "alt": "12 by 12 heatmap of mean cosine similarity between the top 12 specialties; the diagonal is markedly darker than the off-diagonal cells.",
        "caption": "Specialty similarity matrix — mean cosine similarity across the top 12 specialties."
      },
      {
        "type": "output",
        "content": "Within-specialty mean similarity (diagonal):\n  Khoa Da liễu - Thẩm mỹ da             : 0.092\n  Khoa Thần kinh                        : 0.117\n  Khoa Phụ sản                          : 0.125\n  Khoa Tai Mũi Họng                     : 0.139\n  Khoa Tiết niệu                        : 0.125\n  Khoa Tiêu hoá                         : 0.100\n  Khoa Nhi                              : 0.156\n  Khoa Dinh dưỡng, Tiết chế             : 0.099\n  Khoa Phẫu thuật Hàm mặt - Răng hàm mặt: 0.098\n  Khoa Nội tiết                         : 0.116\n  Khoa Mắt                              : 0.208\n  Khoa Hô hấp                           : 0.143\n\nTop 10 highest cross-specialty similarity pairs:\n  Khoa Nhi  <-->  Khoa Dinh dưỡng, Tiết chế : 0.078\n  Khoa Tai Mũi Họng  <-->  Khoa Hô hấp : 0.071\n  Khoa Thần kinh  <-->  Khoa Mắt : 0.059\n  Khoa Tiêu hoá  <-->  Khoa Hô hấp : 0.057\n  Khoa Thần kinh  <-->  Khoa Hô hấp : 0.057\n  Khoa Thần kinh  <-->  Khoa Tiêu hoá : 0.057\n  Khoa Thần kinh  <-->  Khoa Tai Mũi Họng : 0.056\n  Khoa Tiết niệu  <-->  Khoa Nội tiết : 0.056\n  Khoa Tai Mũi Họng  <-->  Khoa Tiêu hoá : 0.053\n  Khoa Nhi  <-->  Khoa Hô hấp : 0.053"
      }
    ]
  },
  {
    "id": "text-preprocessing",
    "title": "02 - Preprocessing",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "metrics",
        "items": [
          {
            "label": "Samples for split",
            "value": "9,293"
          },
          {
            "label": "Specialties (classes)",
            "value": "41"
          },
          {
            "label": "Test samples",
            "value": "1,859",
            "hint": "Train 6,040 · Val 1,394"
          },
          {
            "label": "TF-IDF features",
            "value": "5,000",
            "hint": "unigram + bigram"
          }
        ]
      },
      {
        "type": "heading",
        "text": "02.1 - Filter rare classes & prepare target labels",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* Remove specialty classes with fewer than `MIN_CLASS_SAMPLES = 3` records (`Khoa Tim mạch can thiệp` and `Khoa Giải phẫu bệnh`) so 2-stage stratified Train / Validation / Test splitting works cleanly across the remaining **41 specialties** (9,293 records).\n* Use `question` text exclusively as model input to simulate real-world patient triage before a doctor provides an answer."
      },
      {
        "type": "output",
        "content": "Dropped 2 rare label(s) with < 3 samples for train/val/test stratified split: ['Khoa Tim mạch can thiệp', 'Khoa Giải phẫu bệnh']\nTotal samples ready for train/val/test split: 9,293 | Total classes: 41"
      },
      {
        "type": "heading",
        "text": "02.2 - Stratified Train / Validation / Test split & TF-IDF vectorization",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* Perform a 2-stage stratified split using `RANDOM_STATE = 42`: **65% Train (6,040 samples)**, **15% Validation (1,394 samples)** for hyperparameter tuning, and **20% Hold-out Test (1,859 samples)** for final evaluation.\n* Clean multi-word stop words and pure digits per document independently (`preprocess_texts`) and fit a unigram + bigram `TfidfVectorizer` (`MAX_FEATURES = 5000`, `NGRAM_RANGE = (1, 2)`) strictly on the training split to prevent data leakage."
      },
      {
        "type": "output",
        "content": "Shapes -> Train: (6040, 5000) | Val: (1394, 5000) | Test: (1859, 5000) | Classes: 41"
      }
    ]
  },
  {
    "id": "text-model-training",
    "title": "03 - Model training & hyperparameter tuning",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "metrics",
        "items": [
          {
            "label": "Decision Tree · Accuracy",
            "value": "0.4486",
            "hint": "Macro F1 0.2981"
          },
          {
            "label": "Logistic Regression · Accuracy",
            "value": "0.7106",
            "hint": "Macro F1 0.4460"
          },
          {
            "label": "SVM · Accuracy",
            "value": "0.7219",
            "hint": "Macro F1 0.4511"
          }
        ]
      },
      {
        "type": "markdown",
        "content": "Each classifier is tuned on the validation split (`X_val`, `y_val`) by selecting the candidate configuration with the highest **Validation Macro F1**, then evaluated once on the unseen hold-out test split (`X_test`, `y_test`) via the shared `tune_and_evaluate_model()` helper."
      },
      {
        "type": "heading",
        "text": "03.1 - Decision Tree",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "- **Validation tuning:** Sweeps `max_depth` (`15`, `25`, `40`, `60`, `None`), `min_samples_leaf` (`1`, `2`, `5`, `10`), and `class_weight` (`None`, `'balanced'`). An unbounded tree with two-sample leaves and balanced class weights (`max_depth=None, min_samples_leaf=2, cw=balanced`) achieves the highest validation Macro F1 (**`0.3629`**).\n- **Test performance (`n=1,859`):** Reaches **Accuracy = `0.4486` (`44.86%`)**, **Macro F1 = `0.2981`**, and **Weighted F1 = `0.4623`**, trailing both linear classifiers substantially.\n- **Model limitation:** A single decision tree struggles with high-dimensional sparse TF-IDF matrices across multi-class specialty labels—especially when grown unpruned with small leaves and `class_weight='balanced'`, where axis-aligned splits on individual n-grams overfit noisy lexical cues and fail to generalize across diverse patient phrasing."
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test accuracy",
            "value": "0.4486"
          },
          {
            "label": "Test Macro F1",
            "value": "0.2981"
          },
          {
            "label": "Test Weighted F1",
            "value": "0.4623"
          },
          {
            "label": "Best validation Macro F1",
            "value": "0.3629",
            "hint": "max_depth=None, leaf=2, balanced"
          }
        ]
      },
      {
        "type": "output",
        "content": "Candidate max_depth=15, min_samples_leaf=1, cw=None -> val Macro F1: 0.1762\nCandidate max_depth=15, min_samples_leaf=2, cw=None -> val Macro F1: 0.1749\nCandidate max_depth=15, min_samples_leaf=5, cw=None -> val Macro F1: 0.1784\nCandidate max_depth=15, min_samples_leaf=10, cw=None -> val Macro F1: 0.1674\nCandidate max_depth=25, min_samples_leaf=1, cw=None -> val Macro F1: 0.2271\nCandidate max_depth=25, min_samples_leaf=2, cw=None -> val Macro F1: 0.2244\nCandidate max_depth=25, min_samples_leaf=5, cw=None -> val Macro F1: 0.2128\nCandidate max_depth=25, min_samples_leaf=10, cw=None -> val Macro F1: 0.2135\nCandidate max_depth=40, min_samples_leaf=1, cw=None -> val Macro F1: 0.3038\nCandidate max_depth=40, min_samples_leaf=2, cw=None -> val Macro F1: 0.3019\nCandidate max_depth=40, min_samples_leaf=5, cw=None -> val Macro F1: 0.2827\nCandidate max_depth=40, min_samples_leaf=10, cw=None -> val Macro F1: 0.2657\nCandidate max_depth=60, min_samples_leaf=1, cw=None -> val Macro F1: 0.3200\nCandidate max_depth=60, min_samples_leaf=2, cw=None -> val Macro F1: 0.3136\nCandidate max_depth=60, min_samples_leaf=5, cw=None -> val Macro F1: 0.2988\nCandidate max_depth=60, min_samples_leaf=10, cw=None -> val Macro F1: 0.2825\nCandidate max_depth=None, min_samples_leaf=1, cw=None -> val Macro F1: 0.3435\nCandidate max_depth=None, min_samples_leaf=2, cw=None -> val Macro F1: 0.3214\nCandidate max_depth=None, min_samples_leaf=5, cw=None -> val Macro F1: 0.3333\nCandidate max_depth=None, min_samples_leaf=10, cw=None -> val Macro F1: 0.2898\nCandidate max_depth=15, min_samples_leaf=1, cw=balanced -> val Macro F1: 0.1414\nCandidate max_depth=15, min_samples_leaf=2, cw=balanced -> val Macro F1: 0.1432\nCandidate max_depth=15, min_samples_leaf=5, cw=balanced -> val Macro F1: 0.1504\nCandidate max_depth=15, min_samples_leaf=10, cw=balanced -> val Macro F1: 0.1252\nCandidate max_depth=25, min_samples_leaf=1, cw=balanced -> val Macro F1: 0.2023\nCandidate max_depth=25, min_samples_leaf=2, cw=balanced -> val Macro F1: 0.2147\nCandidate max_depth=25, min_samples_leaf=5, cw=balanced -> val Macro F1: 0.1988\nCandidate max_depth=25, min_samples_leaf=10, cw=balanced -> val Macro F1: 0.1566\nCandidate max_depth=40, min_samples_leaf=1, cw=balanced -> val Macro F1: 0.2673\nCandidate max_depth=40, min_samples_leaf=2, cw=balanced -> val Macro F1: 0.2699\nCandidate max_depth=40, min_samples_leaf=5, cw=balanced -> val Macro F1: 0.2480\nCandidate max_depth=40, min_samples_leaf=10, cw=balanced -> val Macro F1: 0.2093\nCandidate max_depth=60, min_samples_leaf=1, cw=balanced -> val Macro F1: 0.3348\nCandidate max_depth=60, min_samples_leaf=2, cw=balanced -> val Macro F1: 0.3528\nCandidate max_depth=60, min_samples_leaf=5, cw=balanced -> val Macro F1: 0.3233\nCandidate max_depth=60, min_samples_leaf=10, cw=balanced -> val Macro F1: 0.2669\nCandidate max_depth=None, min_samples_leaf=1, cw=balanced -> val Macro F1: 0.3615\nCandidate max_depth=None, min_samples_leaf=2, cw=balanced -> val Macro F1: 0.3629\nCandidate max_depth=None, min_samples_leaf=5, cw=balanced -> val Macro F1: 0.3313\nCandidate max_depth=None, min_samples_leaf=10, cw=balanced -> val Macro F1: 0.2821\nSelected Decision Tree -> max_depth=None, min_samples_leaf=2, cw=balanced (val Macro F1=0.3629)\n=== Decision Tree (Test Set, n=1,859) ===\nAccuracy    : 0.4486 (44.86%)\nMacro F1    : 0.2981\nWeighted F1 : 0.4623"
      },
      {
        "type": "heading",
        "text": "03.2 - Logistic Regression",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "- **Validation tuning:** Sweeps inverse regularization strength $C \\in \\{0.5, 2.0, 5.0, 7.0, 10.0, 20.0, 50.0\\}$ (`0.3487`, `0.4402`, `0.4671`, `0.4731`, `0.4775`, `0.4792`, and `0.4797` validation Macro F1, respectively); **$C = 50.0$** is selected with the highest validation Macro F1 (**`0.4797`**).\n- **Test performance (`n=1,859`):** Achieves **Accuracy = `0.7106` (`71.06%`)**, **Weighted F1 = `0.7011`**, and **Macro F1 = `0.4460`**—improving Accuracy by `+26.20` percentage points over the Decision Tree (`0.4486`).\n- **Error structure:** Higher Weighted F1 (`0.7011`) alongside moderate Macro F1 (`0.4460`) reflects stronger performance on well-represented clinical departments than on ultra-rare specialties with very few samples."
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test accuracy",
            "value": "0.7106"
          },
          {
            "label": "Test Macro F1",
            "value": "0.4460"
          },
          {
            "label": "Test Weighted F1",
            "value": "0.7011"
          },
          {
            "label": "Selected C",
            "value": "50.0",
            "hint": "Validation Macro F1 0.4797"
          }
        ]
      },
      {
        "type": "output",
        "content": "Candidate C=0.5 -> val Macro F1: 0.3487\nCandidate C=2.0 -> val Macro F1: 0.4402\nCandidate C=5.0 -> val Macro F1: 0.4671\nCandidate C=7.0 -> val Macro F1: 0.4731\nCandidate C=10.0 -> val Macro F1: 0.4775\nCandidate C=20.0 -> val Macro F1: 0.4792\nCandidate C=50.0 -> val Macro F1: 0.4797\nSelected Logistic Regression -> C=50.0 (val Macro F1=0.4797)\n=== Logistic Regression (Test Set, n=1,859) ===\nAccuracy    : 0.7106 (71.06%)\nMacro F1    : 0.4460\nWeighted F1 : 0.7011"
      },
      {
        "type": "table",
        "caption": "Per-class test performance of Logistic Regression (n=1,859).",
        "columns": [
          {
            "key": "c0",
            "label": "Specialty"
          },
          {
            "key": "c1",
            "label": "Precision",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Recall",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "F1-score",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Support",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Khoa Chấn thương chỉnh hình",
            "c1": "0.76",
            "c2": "0.46",
            "c3": "0.58",
            "c4": "28"
          },
          {
            "c0": "Khoa Chẩn đoán hình ảnh",
            "c1": "0.81",
            "c2": "0.59",
            "c3": "0.68",
            "c4": "22"
          },
          {
            "c0": "Khoa Cấp cứu",
            "c1": "0.50",
            "c2": "0.42",
            "c3": "0.45",
            "c4": "12"
          },
          {
            "c0": "Khoa Da liễu - Thẩm mỹ da",
            "c1": "0.76",
            "c2": "0.85",
            "c3": "0.80",
            "c4": "179"
          },
          {
            "c0": "Khoa Dinh dưỡng, Tiết chế",
            "c1": "0.58",
            "c2": "0.64",
            "c3": "0.60",
            "c4": "107"
          },
          {
            "c0": "Khoa Dược",
            "c1": "0.56",
            "c2": "0.65",
            "c3": "0.60",
            "c4": "37"
          },
          {
            "c0": "Khoa Gây mê - Hồi sức",
            "c1": "0.88",
            "c2": "0.94",
            "c3": "0.91",
            "c4": "16"
          },
          {
            "c0": "Khoa Hoá trị ung thư",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "5"
          },
          {
            "c0": "Khoa Hô hấp",
            "c1": "0.71",
            "c2": "0.78",
            "c3": "0.74",
            "c4": "74"
          },
          {
            "c0": "Khoa Hậu môn - Trực tràng",
            "c1": "0.77",
            "c2": "0.67",
            "c3": "0.71",
            "c4": "15"
          },
          {
            "c0": "Khoa Hồi sức tích cực",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          },
          {
            "c0": "Khoa Khám bệnh",
            "c1": "0.30",
            "c2": "0.24",
            "c3": "0.27",
            "c4": "37"
          },
          {
            "c0": "Khoa Khám sức khoẻ theo yêu cầu",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Kiểm soát nhiễm khuẩn",
            "c1": "0.40",
            "c2": "0.18",
            "c3": "0.25",
            "c4": "11"
          },
          {
            "c0": "Khoa Lão - Chăm sóc giảm nhẹ",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Lồng ngực - Mạch máu",
            "c1": "0.50",
            "c2": "0.43",
            "c3": "0.46",
            "c4": "7"
          },
          {
            "c0": "Khoa Mắt",
            "c1": "0.94",
            "c2": "0.81",
            "c3": "0.87",
            "c4": "75"
          },
          {
            "c0": "Khoa Ngoại Gan - Mật - Tuỵ",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "4"
          },
          {
            "c0": "Khoa Ngoại Thần kinh",
            "c1": "0.67",
            "c2": "0.25",
            "c3": "0.36",
            "c4": "8"
          },
          {
            "c0": "Khoa Ngoại Tiêu hoá",
            "c1": "1.00",
            "c2": "0.29",
            "c3": "0.44",
            "c4": "7"
          },
          {
            "c0": "Khoa Nhi",
            "c1": "0.60",
            "c2": "0.63",
            "c3": "0.62",
            "c4": "109"
          },
          {
            "c0": "Khoa Nội Tim mạch",
            "c1": "0.68",
            "c2": "0.54",
            "c3": "0.60",
            "c4": "46"
          },
          {
            "c0": "Khoa Nội cơ xương khớp",
            "c1": "0.66",
            "c2": "0.72",
            "c3": "0.69",
            "c4": "46"
          },
          {
            "c0": "Khoa Nội soi",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "3"
          },
          {
            "c0": "Khoa Nội thận - Thận nhân tạo",
            "c1": "0.82",
            "c2": "0.47",
            "c3": "0.60",
            "c4": "19"
          },
          {
            "c0": "Khoa Nội tiết",
            "c1": "0.65",
            "c2": "0.60",
            "c3": "0.63",
            "c4": "78"
          },
          {
            "c0": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c1": "0.81",
            "c2": "0.78",
            "c3": "0.79",
            "c4": "86"
          },
          {
            "c0": "Khoa Phẫu thuật Tim mạch",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Phụ sản",
            "c1": "0.79",
            "c2": "0.81",
            "c3": "0.80",
            "c4": "171"
          },
          {
            "c0": "Khoa Phục hồi chức năng",
            "c1": "0.33",
            "c2": "0.25",
            "c3": "0.29",
            "c4": "12"
          },
          {
            "c0": "Khoa Sơ sinh",
            "c1": "0.33",
            "c2": "0.11",
            "c3": "0.17",
            "c4": "9"
          },
          {
            "c0": "Khoa Tai Mũi Họng",
            "c1": "0.84",
            "c2": "0.83",
            "c3": "0.83",
            "c4": "153"
          },
          {
            "c0": "Khoa Thăm dò chức năng hô hấp",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Thần kinh",
            "c1": "0.69",
            "c2": "0.84",
            "c3": "0.76",
            "c4": "177"
          },
          {
            "c0": "Khoa Tiêu hoá",
            "c1": "0.64",
            "c2": "0.77",
            "c3": "0.70",
            "c4": "111"
          },
          {
            "c0": "Khoa Tiết niệu",
            "c1": "0.84",
            "c2": "0.88",
            "c3": "0.86",
            "c4": "116"
          },
          {
            "c0": "Khoa Tuyến vú",
            "c1": "0.50",
            "c2": "0.22",
            "c3": "0.31",
            "c4": "9"
          },
          {
            "c0": "Khoa Tạo hình - Thẩm mỹ",
            "c1": "0.67",
            "c2": "0.25",
            "c3": "0.36",
            "c4": "8"
          },
          {
            "c0": "Khoa Vi sinh",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          },
          {
            "c0": "Khoa Xét nghiệm",
            "c1": "0.59",
            "c2": "0.50",
            "c3": "0.54",
            "c4": "52"
          },
          {
            "c0": "Khoa Y học cổ truyền",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          }
        ]
      },
      {
        "type": "heading",
        "text": "03.3 - SVM (LinearSVC)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "- **Validation tuning:** Sweeps $C \\in \\{0.25, 0.5, 1.0, 2.0\\}$ (`0.4733`, `0.4841`, `0.4864`, and `0.4811` validation Macro F1, respectively); **$C = 1.0$** is selected with the highest validation Macro F1 (**`0.4864`**).\n- **Test performance (`n=1,859`):** Achieves **Accuracy = `0.7219` (`72.19%`)**, **Macro F1 = `0.4511`**, and **Weighted F1 = `0.7113`**.\n- **Key takeaway:** With $C = 1.0$ selected on validation, LinearSVC maintains strong overall classification accuracy (`72.19%`) and weighted F1 (`0.7113`) on the `n=1,859` test set, while Macro F1 (`0.4511`) reflects lower recall on smaller classes compared to overall accuracy."
      },
      {
        "type": "metrics",
        "items": [
          {
            "label": "Test accuracy",
            "value": "0.7219"
          },
          {
            "label": "Test Macro F1",
            "value": "0.4511"
          },
          {
            "label": "Test Weighted F1",
            "value": "0.7113"
          },
          {
            "label": "Selected C",
            "value": "1.0",
            "hint": "Validation Macro F1 0.4864"
          }
        ]
      },
      {
        "type": "output",
        "content": "Candidate C=0.25 -> val Macro F1: 0.4733\nCandidate C=0.5 -> val Macro F1: 0.4841\nCandidate C=1.0 -> val Macro F1: 0.4864\nCandidate C=2.0 -> val Macro F1: 0.4811\nSelected SVM -> C=1.0 (val Macro F1=0.4864)\n=== SVM (Test Set, n=1,859) ===\nAccuracy    : 0.7219 (72.19%)\nMacro F1    : 0.4511\nWeighted F1 : 0.7113"
      },
      {
        "type": "table",
        "caption": "Per-class test performance of LinearSVC (n=1,859).",
        "columns": [
          {
            "key": "c0",
            "label": "Specialty"
          },
          {
            "key": "c1",
            "label": "Precision",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Recall",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "F1-score",
            "align": "right"
          },
          {
            "key": "c4",
            "label": "Support",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Khoa Chấn thương chỉnh hình",
            "c1": "0.78",
            "c2": "0.50",
            "c3": "0.61",
            "c4": "28"
          },
          {
            "c0": "Khoa Chẩn đoán hình ảnh",
            "c1": "0.76",
            "c2": "0.59",
            "c3": "0.67",
            "c4": "22"
          },
          {
            "c0": "Khoa Cấp cứu",
            "c1": "0.45",
            "c2": "0.42",
            "c3": "0.43",
            "c4": "12"
          },
          {
            "c0": "Khoa Da liễu - Thẩm mỹ da",
            "c1": "0.76",
            "c2": "0.89",
            "c3": "0.82",
            "c4": "179"
          },
          {
            "c0": "Khoa Dinh dưỡng, Tiết chế",
            "c1": "0.61",
            "c2": "0.61",
            "c3": "0.61",
            "c4": "107"
          },
          {
            "c0": "Khoa Dược",
            "c1": "0.61",
            "c2": "0.62",
            "c3": "0.61",
            "c4": "37"
          },
          {
            "c0": "Khoa Gây mê - Hồi sức",
            "c1": "0.83",
            "c2": "0.94",
            "c3": "0.88",
            "c4": "16"
          },
          {
            "c0": "Khoa Hoá trị ung thư",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "5"
          },
          {
            "c0": "Khoa Hô hấp",
            "c1": "0.69",
            "c2": "0.80",
            "c3": "0.74",
            "c4": "74"
          },
          {
            "c0": "Khoa Hậu môn - Trực tràng",
            "c1": "0.71",
            "c2": "0.67",
            "c3": "0.69",
            "c4": "15"
          },
          {
            "c0": "Khoa Hồi sức tích cực",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          },
          {
            "c0": "Khoa Khám bệnh",
            "c1": "0.41",
            "c2": "0.32",
            "c3": "0.36",
            "c4": "37"
          },
          {
            "c0": "Khoa Khám sức khoẻ theo yêu cầu",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Kiểm soát nhiễm khuẩn",
            "c1": "0.40",
            "c2": "0.18",
            "c3": "0.25",
            "c4": "11"
          },
          {
            "c0": "Khoa Lão - Chăm sóc giảm nhẹ",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Lồng ngực - Mạch máu",
            "c1": "0.40",
            "c2": "0.29",
            "c3": "0.33",
            "c4": "7"
          },
          {
            "c0": "Khoa Mắt",
            "c1": "0.91",
            "c2": "0.81",
            "c3": "0.86",
            "c4": "75"
          },
          {
            "c0": "Khoa Ngoại Gan - Mật - Tuỵ",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "4"
          },
          {
            "c0": "Khoa Ngoại Thần kinh",
            "c1": "1.00",
            "c2": "0.12",
            "c3": "0.22",
            "c4": "8"
          },
          {
            "c0": "Khoa Ngoại Tiêu hoá",
            "c1": "1.00",
            "c2": "0.43",
            "c3": "0.60",
            "c4": "7"
          },
          {
            "c0": "Khoa Nhi",
            "c1": "0.64",
            "c2": "0.62",
            "c3": "0.63",
            "c4": "109"
          },
          {
            "c0": "Khoa Nội Tim mạch",
            "c1": "0.62",
            "c2": "0.57",
            "c3": "0.59",
            "c4": "46"
          },
          {
            "c0": "Khoa Nội cơ xương khớp",
            "c1": "0.67",
            "c2": "0.72",
            "c3": "0.69",
            "c4": "46"
          },
          {
            "c0": "Khoa Nội soi",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "3"
          },
          {
            "c0": "Khoa Nội thận - Thận nhân tạo",
            "c1": "0.86",
            "c2": "0.63",
            "c3": "0.73",
            "c4": "19"
          },
          {
            "c0": "Khoa Nội tiết",
            "c1": "0.65",
            "c2": "0.60",
            "c3": "0.63",
            "c4": "78"
          },
          {
            "c0": "Khoa Phẫu thuật Hàm mặt - Răng hàm mặt",
            "c1": "0.79",
            "c2": "0.79",
            "c3": "0.79",
            "c4": "86"
          },
          {
            "c0": "Khoa Phẫu thuật Tim mạch",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Phụ sản",
            "c1": "0.80",
            "c2": "0.82",
            "c3": "0.81",
            "c4": "171"
          },
          {
            "c0": "Khoa Phục hồi chức năng",
            "c1": "0.38",
            "c2": "0.25",
            "c3": "0.30",
            "c4": "12"
          },
          {
            "c0": "Khoa Sơ sinh",
            "c1": "0.20",
            "c2": "0.11",
            "c3": "0.14",
            "c4": "9"
          },
          {
            "c0": "Khoa Tai Mũi Họng",
            "c1": "0.84",
            "c2": "0.83",
            "c3": "0.84",
            "c4": "153"
          },
          {
            "c0": "Khoa Thăm dò chức năng hô hấp",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "1"
          },
          {
            "c0": "Khoa Thần kinh",
            "c1": "0.73",
            "c2": "0.85",
            "c3": "0.78",
            "c4": "177"
          },
          {
            "c0": "Khoa Tiêu hoá",
            "c1": "0.67",
            "c2": "0.77",
            "c3": "0.71",
            "c4": "111"
          },
          {
            "c0": "Khoa Tiết niệu",
            "c1": "0.82",
            "c2": "0.91",
            "c3": "0.86",
            "c4": "116"
          },
          {
            "c0": "Khoa Tuyến vú",
            "c1": "0.60",
            "c2": "0.33",
            "c3": "0.43",
            "c4": "9"
          },
          {
            "c0": "Khoa Tạo hình - Thẩm mỹ",
            "c1": "0.50",
            "c2": "0.25",
            "c3": "0.33",
            "c4": "8"
          },
          {
            "c0": "Khoa Vi sinh",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          },
          {
            "c0": "Khoa Xét nghiệm",
            "c1": "0.57",
            "c2": "0.50",
            "c3": "0.53",
            "c4": "52"
          },
          {
            "c0": "Khoa Y học cổ truyền",
            "c1": "0.00",
            "c2": "0.00",
            "c3": "0.00",
            "c4": "2"
          }
        ]
      },
      {
        "type": "heading",
        "text": "03.4 - Comparing Decision Tree, Logistic Regression, and SVM (Question Only)",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "- **Linear models clearly outperform Decision Tree on sparse text:** Both **SVM** (`72.19%` Accuracy, `0.7113` Weighted F1, `0.4511` Macro F1) and **Logistic Regression** (`71.06%` Accuracy, `0.7011` Weighted F1, `0.4460` Macro F1) outperform the **Decision Tree** (`44.86%` Accuracy, `0.4623` Weighted F1, `0.2981` Macro F1) by **~26.2–27.3 percentage points** in Accuracy, **~0.24–0.25** in Weighted F1, and **~0.15** in Macro F1, confirming that linear decision boundaries handle high-dimensional TF-IDF n-gram features far more effectively than single-tree splits on short question text.\n- **SVM leads across all metrics on the Question Only test set:** **SVM** achieves the highest **Accuracy (`0.7219`)**, **Weighted F1 (`0.7113`)**, and **Macro F1 (`0.4511`)**, edging out **Logistic Regression** by `+0.0113` in Accuracy (`+1.13` percentage points), `+0.0102` in Weighted F1, and `+0.0051` in Macro F1, indicating stronger margin separation and slightly better balance across classes when relying solely on the question text."
      },
      {
        "type": "output",
        "content": "=== MODEL COMPARISON ON TEST SET (QUESTION ONLY) ===\n              Model  Accuracy  Macro F1  Weighted F1\n      Decision Tree    0.4486    0.2981       0.4623\nLogistic Regression    0.7106    0.4460       0.7011\n                SVM    0.7219    0.4511       0.7113"
      },
      {
        "type": "table",
        "caption": "Compiled from the printed metrics above (best test accuracy highlighted).",
        "columns": [
          {
            "key": "c0",
            "label": "Model"
          },
          {
            "key": "c1",
            "label": "Accuracy",
            "align": "right"
          },
          {
            "key": "c2",
            "label": "Macro F1",
            "align": "right"
          },
          {
            "key": "c3",
            "label": "Weighted F1",
            "align": "right"
          }
        ],
        "rows": [
          {
            "c0": "Decision Tree",
            "c1": "0.4486",
            "c2": "0.2981",
            "c3": "0.4623"
          },
          {
            "c0": "Logistic Regression",
            "c1": "0.7106",
            "c2": "0.4460",
            "c3": "0.7011"
          },
          {
            "c0": "SVM",
            "c1": "0.7219",
            "c2": "0.4511",
            "c3": "0.7113"
          }
        ],
        "highlightBest": {
          "key": "c1",
          "mode": "max"
        }
      },
      {
        "type": "figure",
        "src": "figures/text/fig-14.png",
        "alt": "Grouped bar chart comparing Decision Tree, Logistic Regression and SVM on accuracy, macro F1 and weighted F1.",
        "caption": "Model comparison on the hold-out test set (question only)."
      }
    ]
  },
  {
    "id": "text-conclusion",
    "title": "04 - Conclusion",
    "defaultOpen": false,
    "blocks": [
      {
        "type": "heading",
        "text": "04.1 - Limitations",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Severe class imbalance (41 specialties):** Specialty counts range from nearly 900 samples down to 1–3 samples, leaving rare departments with too little signal for reliable classification.\n* **Surface-level TF-IDF representation:** Bag-of-words / TF-IDF features do not capture deeper medical semantics, Vietnamese clinical synonyms/abbreviations, or symptom negation (e.g., *\"không sốt, chỉ ho\"*).\n* **Single-label assumption and LLM label noise:** Silver labels generated by `deepseek-chat` may carry residual noise, and single-label classification forces multi-symptom questions into a single department even when multiple specialties apply."
      },
      {
        "type": "heading",
        "text": "04.2 - Future Directions",
        "level": 3
      },
      {
        "type": "markdown",
        "content": "* **Vietnamese & biomedical pretrained transformers:** Fine-tune models such as PhoBERT or domain-adapted medical transformers to capture context and symptom phrasing beyond TF-IDF.\n* **Imbalance handling and label hierarchy:** Test `class_weight=\"balanced\"`, data augmentation for tail classes, or a two-stage hierarchical grouping (broad clinical groups first, then specific departments) and merge ultra-rare departments where clinically appropriate.\n* **Top-$k$ triage and richer context:** Evaluate Top-3 accuracy and return ranked specialty probabilities (`predict_proba` / calibrated margins) for safer patient triage, and explore adding metadata (age, sex) or leveraging `answer` text during training via knowledge distillation while keeping `question`-only inference."
      }
    ]
  }
]

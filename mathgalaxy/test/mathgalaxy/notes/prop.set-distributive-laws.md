# 并与交的分配律　`prop.set-distributive-laws`　·　说明
根 `../`

取两个指标，就得到二元形式 $B\cap(A_1\cup A_2)=(B\cap A_1)\cup(B\cap A_2)$ 和 $B\cup(A_1\cap A_2)=(B\cup A_1)\cap(B\cup A_2)$。

两次使用第一式，可得 $\bigl(\bigcup_{i\in I}A_i\bigr)\cap\bigl(\bigcup_{j\in J}B_j\bigr)=\bigcup_{i\in I}\bigcup_{j\in J}(A_i\cap B_j)$。取补后两条分配律互相转化，见 `prop.de-morgan-sets`。

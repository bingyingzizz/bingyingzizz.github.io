# 对构造序列的长度归纳
`imp.derived-formula-induction` · 推出 · strong 边 · 根 `../`

`thm.induction` 归纳原理与递推定义 + `def.first-order-language` 一阶语言 + `def.formula` 公式 → `prop.formula-induction` 公式的结构归纳

两种情形用同一论证。项的起始对象是变元和常元，生成规则是用函数符号复合。公式的起始对象是原子公式，生成规则是否定、合取和全称量化，析取、蕴含和存在量词等缩写先行展开。

称有限序列 $e_1,\ldots,e_k$ 为**构造序列**，若每个 $e_i$ 或是起始对象，或由排在它前面的对象经一条生成规则得到。项与公式都由有限步生成，故每个项或公式都是某个相应构造序列的末项。

> 续见 proofs/imp.derived-formula-induction.2.md

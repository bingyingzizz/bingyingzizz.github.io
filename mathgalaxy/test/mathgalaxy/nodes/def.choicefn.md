# 选择函数　`def.choicefn`
选择函数
layer 4 · 定义 · 选择原理 · 序理论+集合论
[在星图里打开](../#n=def.choicefn)　·　[节点索引](../index.md)

相关性质与结果 · [有限选择无需选择公理](./prop.finite-choice.md)

对集合族 $F$，**选择函数**是定义域为 $F$ 且对每个 $X\in F$ 都满足 $f(X)\in X$ 的函数。对带指标的族 $(A_i)_{i\in I}$，选择函数以 $I$ 为定义域，满足 $f(i)\in A_i$。后一种写法允许同一个集合出现在多个指标处，各处的选择可以不同。

## 为什么成立（入边，证明在 proofs/）
- [`def.function`](../nodes/def.function.md) 映射：用到了定义 映射　[proofs/def-link.choicefn-rel.md](../proofs/def-link.choicefn-rel.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.choicefn.2.md)

refs: A. Marks, Set Theory (2026-01-31), §2, p. 12, Choice

## 说明
选择函数存在的有限情形见 `prop.finite-choice`。一般情形的等价表述见 `prop.choice-forms`。

引用：`def.choicefn`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

# 不动域　`def.fixed-field`
不动域：自同构群固定下来的元素
layer 16 · 定义 · Galois 理论 · 抽象代数
[在星图里打开](../#n=def.fixed-field)　·　[节点索引](../index.md)

相关性质与结果 · [不动域与子群包含反向](./prop.fixed-field-order.md)

设 $L/K$ 是域扩张，$H \le \operatorname{Aut}_{K}(L)$ 是 $K$-自同构群的子群。集合
$L^{H} := \{\, x \in L : \sigma(x) = x \quad\forall \sigma \in H \,\}$
称为 $H$ 的**不动域**（fixed field）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.fixed-field.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.fixed-field.3.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), fixed field before Theorem 3.4, p. 36

## 说明
在 $\mathbb C/\mathbb R$ 中，复共轭固定 $a+bi$ 当且仅当 $b=0$，故它生成的群的不动域为 $\mathbb R$。 公共不动点构成子域的理由见 `prop.fixed-field-order`。

引用：`def.fixed-field`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

# 特征标的运算　`prop.character-operations`
群特征标的直和、张量积与对偶公式
layer 25 · 命题 · 特征标与特征标表 · 抽象代数
[在星图里打开](../#n=prop.character-operations)　·　[节点索引](../index.md)

所属主题 · [群特征标](./def.group-character.md)

设 $V,W$ 是任意群 $G$ 在域 $F$ 上的有限维表示。对每个 $g\in G$，
$$\begin{aligned}
\chi_{V\oplus W}(g)&=\chi_V(g)+\chi_W(g),\\
\chi_{V\otimes W}(g)&=\chi_V(g)\chi_W(g),\\
\chi_{V^*}(g)&=\chi_V(g^{-1}).
\end{aligned}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.character-operations.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.character-operations.5.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, §§3.2–3.4, pp. 34–37（原书有限群；任意群情形由逐个作用算子求迹）

## 说明
对称平方与外平方的计算见 `prop.square-characters`。 限制表示的特征标就是原特征标在子群上的限制；诱导表示的特征标由诱导特征标公式计算。

引用：`prop.character-operations`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

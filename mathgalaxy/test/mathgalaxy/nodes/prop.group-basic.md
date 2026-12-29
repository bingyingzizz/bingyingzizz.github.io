# 群的基本性质　`prop.group-basic`
群的消去律与逆的公式
layer 17 · 命题 · 代数结构 · 抽象代数
[在星图里打开](../#n=prop.group-basic)　·　[节点索引](../index.md)

所属主题 · [群](./def.group.md)

设 $G$ 是群，$a, b, c \in G$。则单位元唯一，每个元素的逆元也唯一，并有以下运算律。

**(i) 消去律**：$ab = ac \implies b = c$，$ba = ca \implies b = c$；

**(ii) 逆的公式**：$(ab)^{-1} = b^{-1}a^{-1}$，$(a^{-1})^{-1} = a$，$e^{-1} = e$；

**(iii)** 对 $m, n \in \mathbb{Z}$：$a^{m}a^{n} = a^{m+n}$，$(a^{m})^{n} = a^{mn}$，$a^{0} = e$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.group-basic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.group-basic.3.md)

refs: Lang, Algebra, Ch. I；J. S. Milne, Group Theory, v4.01 (2025-11-06), 1.2 and equation (4), pp. 8–9

## 说明
注意逆元公式中的次序。若同时有 $(ab)^{-1}=a^{-1}b^{-1}$，再取逆就得到 $ab=ba$。

引用：`prop.group-basic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

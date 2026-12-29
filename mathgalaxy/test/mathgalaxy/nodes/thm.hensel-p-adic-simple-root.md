# Hensel 引理：p 进单根提升　`thm.hensel-p-adic-simple-root`
Hensel 引理：p 进整数环中单根的存在与唯一性
layer 36 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.hensel-p-adic-simple-root)　·　[节点索引](../index.md)

设 $p$ 是素数，$f\in\mathbb Z_p[X]$、$a\in\mathbb Z_p$。直接在 $p$ 进整数环上取形式导数，以 $f'$ 表示所得多项式，其系数仍在 $\mathbb Z_p$ 中。若

$$f(a)\in p\mathbb Z_p,\qquad f'(a)\notin p\mathbb Z_p,$$

则存在唯一 $\alpha\in\mathbb Z_p$ 使得

$$f(\alpha)=0,\qquad \alpha-a\in p\mathbb Z_p.$$

即模 $p$ 的单根在指定剩余类中唯一提升为 $p$ 进整数根。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.hensel-p-adic-simple-root.2.md)

refs: J.-H. Evertse, Notes on Diophantine Approximation (2010), Ch. 9, §9.3 Theorem 9.3.7, pp. 88–89（以整数代表元陈述，对 p 进整数 a 先取模 p 代表；此处用有限商与逆极限另证）, https://www.math.leidenuniv.nl/~evertsejh/Padic.pdf

> 说明见 `notes/thm.hensel-p-adic-simple-root.md`

引用：`thm.hensel-p-adic-simple-root`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

# θ 与 π 的 Abel 变换　`lem.abel-theta-pi`
Abel 变换：$\theta$ 与 $\pi$ 的互相表示
layer 32 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.abel-theta-pi)　·　[节点索引](../index.md)

所属主题 · [素数计数函数](./def.prime-counting.md)

$\theta(x)=\pi(x)\log x-\int_{2}^{x}\frac{\pi(t)}{t}\,\mathrm{d}t$，$\pi(x)=\frac{\theta(x)}{\log x}+\int_{2}^{x}\frac{\theta(t)}{t\log^{2}t}\,\mathrm{d}t$（$x\ge2$）。

## 它能推出什么 / 谁在用它
- ⇒ [`lem.theta-pi-equivalence`](../nodes/lem.theta-pi-equivalence.md) θ~x 与 π~x/log x 等价

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.abel-theta-pi.2.md)

refs: T. M. Apostol, Introduction to Analytic Number Theory, §4.3, Theorems 4.2–4.3, pp. 76–79

## 说明
$\pi$ 对每个素数赋予权重 $1$，$\theta$ 赋予权重 $\log p$。在两个方向上分别乘以 $\log p$ 和它的倒数，就能互换这两种权重。

引用：`lem.abel-theta-pi`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

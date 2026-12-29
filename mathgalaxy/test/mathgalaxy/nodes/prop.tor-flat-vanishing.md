# 平坦与挠积消失　`prop.tor-flat-vanishing`
平坦当且仅当所有高次挠积为零
layer 26 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.tor-flat-vanishing)　·　[节点索引](../index.md)

所属主题 · [平坦模](./def.flat-module.md)

设 $R$ 是环、$F$ 是右 $R$-模。下列条件等价：

1. $F$ **平坦**；
2. 对每个左 $R$-模 $N$：$\operatorname{Tor}_{1}^{R}(F, N) = 0$；
3. 对每个左 $R$-模 $N$ 与每个 $n \ge 1$：$\operatorname{Tor}_{n}^{R}(F, N) = 0$。

这里要求消失的只有正次数的挠积。零次有 $\operatorname{Tor}_0^R(F,R)\cong F$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tor-flat-vanishing.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.tor-flat-vanishing.4.md)

refs: Rotman, An Introduction to Homological Algebra (2nd ed.), Ext 与 Tor 的部分 · 平坦 ⟺ 高次 Tor 为零；Weibel, An Introduction to Homological Algebra, Exercise 3.2.1, p. 69（左模版，对反环应用）

> 说明见 `notes/prop.tor-flat-vanishing.md`

引用：`prop.tor-flat-vanishing`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

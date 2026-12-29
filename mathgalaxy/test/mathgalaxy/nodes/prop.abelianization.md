# 交换化　`prop.abelianization`
交换化 $G \mapsto G^{\mathrm{ab}}$ 是左伴随
layer 21 · 命题 · 代数结构 · 抽象代数
[在星图里打开](../#n=prop.abelianization)　·　[节点索引](../index.md)

**交换化**函子

$$(-)^{\mathrm{ab}} : \mathbf{Grp} \longrightarrow \mathbf{Ab}, \qquad G \longmapsto G^{\mathrm{ab}} := G / [G, G]$$

把群同态 $u:H\to G$ 送到 $h[H,H]\mapsto u(h)[G,G]$ 给出的同态。它是含入函子 $\mathbf{Ab} \hookrightarrow \mathbf{Grp}$ 的**左伴随**。

## 它能推出什么 / 谁在用它
- ⇒ [`ex.abelianization-equalizer`](../nodes/ex.abelianization-equalizer.md) 交换化不保等化子
- ⇒ [`prop.group-homology-bar`](../nodes/prop.group-homology-bar.md) 标准消解计算群同调

- …另有出边，续页见 [第 6 页](./prop.abelianization.6.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.abelianization.2.md)

refs: Le Stum, Exercise 1.9

## 说明
交换化保留了所有取值于交换群的同态所能分辨的信息。

引用：`prop.abelianization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

# 单态射与满态射　`def.mono`
单态射与满态射
layer 6 · 定义 · 单满、子对象与像 · 范畴论
[在星图里打开](../#n=def.mono)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.mono.2.md)

态射 $i : Y \to X$ 叫**单态射**（mono），如果对任意对象 $Z$ 与任意 $f, g : Z \to Y$，

$$i \circ f = i \circ g \;\Longrightarrow\; f = g$$

这称为左可消。对偶地，若任意两条从 $X$ 出发的平行态射 $u,v$ 满足 $ui=vi$ 时都有 $u=v$，则称 $i$ 为**满态射**（epi），也称右可消。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.grp-kernel-image`](../nodes/prop.grp-kernel-image.md) 群范畴中的核与像

- …另有出边，续页见 [第 4 页](./def.mono.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./def.mono.3.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Definition 1.3.9, Exercise 1.27, p. 23；Stacks Project, Categories, Definition 4.13.1, https://stacks.math.columbia.edu/tag/003A

> 说明见 `notes/def.mono.md`

引用：`def.mono`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

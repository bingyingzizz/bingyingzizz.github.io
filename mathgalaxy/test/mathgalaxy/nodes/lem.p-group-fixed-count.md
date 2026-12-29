# 有限 p 群作用的不动点同余　`lem.p-group-fixed-count`
有限 p 群作用的不动点同余
layer 22 · 引理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=lem.p-group-fixed-count)　·　[节点索引](../index.md)

所属主题 · [群作用](./def.group-action.md)

设有限 $p$-群 $P$ 作用在有限集 $X$ 上。记 $X^P=\{x\in X:\forall g\in P,\ gx=x\}$。则
$$|X|\equiv |X^P|\pmod p.$$
特别地，若 $p\nmid |X|$，就存在被全群固定的点。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.sylow-containment`](../nodes/prop.sylow-containment.md) Sylow 子群的包含性与共轭性
- ⇒ [`thm.sylow`](../nodes/thm.sylow.md) Sylow 定理

- …另有出边，续页见 [第 4 页](./lem.p-group-fixed-count.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.p-group-fixed-count.2.md)

refs: J. S. Milne, Group Theory, v4.01, Lemma 5.1, p. 78

## 说明
由 `def.p-group`，平凡群也包括在内，此时所有点都不动。空集时两边都是零。

引用：`lem.p-group-fixed-count`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

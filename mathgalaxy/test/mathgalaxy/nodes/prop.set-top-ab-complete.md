# Set、Top、Ab 的完备性　`prop.set-top-ab-complete`
集合、拓扑空间和阿贝尔群的极限与余极限
layer 16 · 命题 · 图与极限 · 范畴论
[在星图里打开](../#n=prop.set-top-ab-complete)　·　[节点索引](../index.md)

$\mathbf{Set}$、$\mathbf{Top}$ 和 $\mathbf{Ab}$ 都有所有小极限与小余极限。对小图 $D:I\to\mathbf{Set}$，极限可取为全体相容族
$$\varprojlim D=\Bigl\{(x_i)_i\in\prod_iD(i):D(\alpha)(x_i)=x_j\ (\alpha:i\to j)\Bigr\},$$
余极限可取为不交并 $\coprod_iD(i)$ 的商集，所用等价关系由 $(i,x)\sim(j,D(\alpha)(x))$ 生成，其中 $\alpha:i\to j$，$x\in D(i)$。

遗忘函子 $\mathbf{Top}\to\mathbf{Set}$ 保两者。遗忘函子 $\mathbf{Ab}\to\mathbf{Set}$ 保小极限，却连二元余积也不保。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.set-top-ab-complete.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.set-top-ab-complete.6.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercises 1.35, 1.38, 1.45

> 说明见 `notes/prop.set-top-ab-complete.md`

引用：`prop.set-top-ab-complete`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

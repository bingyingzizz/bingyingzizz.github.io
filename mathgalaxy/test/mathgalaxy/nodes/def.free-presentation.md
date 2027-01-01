# 自由表示　`def.free-presentation`
自由表示
layer 14 · 定义 · 紧 Hausdorff 空间 · 拓扑学
[在星图里打开](../#n=def.free-presentation)　·　[节点索引](../index.md)

一般概念 · [等化子 / 余等化子](./def.equalizer.md)
相关性质与结果 · [自由表示的余等化子](./prop.free-presentation-coequalizer.md)

紧 Hausdorff 空间 $S$ 的一个**自由表示**是图
$$F'\overset{d_0}{\underset{d_1}{\rightrightarrows}} F\xrightarrow{p}S,$$
其中 $F',F$ 都是自由紧 Hausdorff 空间，$p$ 是连续满射，$pd_0=pd_1$，且到纤维积的诱导连续映射 $(d_0,d_1):F'\to F\times_S F$ 也是满射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.free-presentation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.free-presentation.3.md)

refs: Le Stum, An introduction to condensed mathematics, Definition 2.2.3, p. 46

## 说明
$F$ 给出生成元，$F'$ 给出关系。第二个满射保证所有同纤维点对都由这些关系给出，见 `prop.free-presentation-coequalizer`。

引用：`def.free-presentation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

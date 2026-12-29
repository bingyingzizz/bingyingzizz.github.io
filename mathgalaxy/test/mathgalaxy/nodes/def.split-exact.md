# 分裂短正合列　`def.split-exact`
分裂的短正合列
layer 19 · 定义 · 加法与阿贝尔范畴 · 同调代数
[在星图里打开](../#n=def.split-exact)　·　[节点索引](../index.md)

一般概念 · [一般正合列](./def.exact-sequence.md)
相关性质与结果 · [分裂引理](./prop.split-exact-biproduct.md)

阿贝尔范畴中的短正合列
$$0\longrightarrow M_1\xrightarrow{i_1}M\xrightarrow{i_2}M_2\longrightarrow0$$
叫作分裂的，如果它同构于
$$0\longrightarrow M_1\xrightarrow{\mathrm{in}_1}M_1\oplus M_2\xrightarrow{\mathrm{pr}_2}M_2\longrightarrow0,$$
其中第一箭头是含入，第二箭头是投影。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.split-exact.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.split-exact.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025-03-10), Definition 5.1.6, p. 102

## 说明
同构须与两支箭头相容。可将两端的同构吸收到直和的两个分量中，从而让两端映射均为恒等。用截面或收缩判断分裂见 `prop.split-exact-biproduct`。

引用：`def.split-exact`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)

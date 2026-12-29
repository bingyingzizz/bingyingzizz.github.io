# 左/右导出函子　`def.right-derived-functor`　·　说明
根 `../`

**右侧的性质。** 对置于零次的对象，可取从零次开始的内射消解，负次右导出消失见 `prop.right-derived-zero-left-exact`。由 `thm.derived-long-exact`，对短正合列 $0\to M'\to M\to M''\to0$，连接同态为 $R^0F(M'')\to R^1F(M')$。若 $F$ 左正合，则 $R^0F\cong F$（`prop.left-exact-iff-R0`）。

**左侧的对应。** 对置于零次的对象，采用非负链次数的投射消解。若 $F$ 右正合，则 $L_0F\cong F$，见 `prop.left-exact-iff-R0` 中已经证明的对偶结论。张量函子的左导出及其同调长正合列的具体情形见 `def.tor` 与 `prop.tor-balanced`。

两侧的 Kan 延拓表述见 `prop.derived-functor-kan-extension`。这里仅索引各自已经证明的性质，右导出长正合列的现有证明不能直接当作左导出一般版本的证明。

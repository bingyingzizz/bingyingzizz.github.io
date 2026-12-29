# Stone 覆盖加细与内射维数移位
`imp.cond-stone-cech-acyclic-criterion` · 推出 · strong 边 · 根 `../`

反向，对满足第二条件的任意 $F$，由 `thm.cond-topos`、`thm.topos-abelian-grothendieck` 和 `prop.grothendieck-enough-injectives`，取单射 $F\hookrightarrow I$，其中 $I$ 内射，令 $Q=I/F$。由 `prop.abelian-sheafification-exact`，商层由逐项商预层层化得到，故商映射在局部提升意义下满；具体由 `prop.sheaf-epi-criterion`，任意截面 $q\in Q(T)$ 可沿有限覆盖局部提升到 $I$。按前述加细，取有限个界内 Stone 分支 $W_i\to T$ 及其局部提升 $t_i\in I(W_i)$，令 $W=\bigsqcup_i W_i$，$p:W\to T$ 为单个 Stone 满射。由 `def.sheaf` 的粘合条件，不同分支的交为 $\emptyset$，且空覆盖给出 $I(\emptyset)=0$，所以这些提升相容且唯一粘合成 $t\in I(W)$，即 $I(W)\cong\prod_i I(W_i)$。两拉回之差 $\delta t$ 属于 $F(W\times_TW)$，且 $\delta^2t=0$。第二条件在一次给出 $a\in F(W)$ 使 $\delta a=\delta t$。于是 $t-a$ 的两拉回相同，按层条

> 续见 proofs/imp.cond-stone-cech-acyclic-criterion.5.md

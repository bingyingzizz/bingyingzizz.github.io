# 逐次分出双曲平面，再消去公共部分
`imp.witt-decomposition` · 推出 · strong 边 · 根 `../`

`def.hyperbolic-plane` 双曲平面 + `prop.form-splitting` 非退化子空间的正交分解 + `thm.witt-cancellation` Witt 消去定理 → `thm.witt-decomposition` Witt 分解定理

若没有迷向向量，取 $r=0$、$D=V$。否则取迷向向量 $v$。由非退化性可选 $w$ 使 $\beta(v,w)\ne0$，缩放至 $\beta(v,w)=1$。令 $w'=w-\beta(w,w)v/2$，则
$$\beta(v,w')=1,\qquad\beta(w',w')=\beta(w,w)-\beta(w,w)\beta(v,w)=0.$$
两向量生成双曲平面，配对矩阵的行列式为 $-1$，故限制型非退化。由非退化子空间的正交分解，正交补仍非退化且维数少二。在正交补上重复，有限步后必停。

若另有 $V\cong H^{\perp s}\perp D'$，不妨设 $r\le s$。由 Witt 消去定理消去 $r$ 个共同的双曲平面，得到 $D\cong H^{\perp(s-r)}\perp D'$。若 $s>r$，右边含迷向向量，而左边没有，矛盾。因此 $s=r$ 且 $D\cong D'$。

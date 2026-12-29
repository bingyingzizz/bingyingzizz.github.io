# 先取共同目标，再逐条边后合成
`imp.filtered-finite-cocones` · 推出 · strong 边 · 根 `../`

`def.filtered-category` 滤过范畴 + `def.cofiltered-category` 余滤过范畴 + `def.cone` 锥 → `prop.filtered-finite-cocones` 滤过性的有限余锥判据

**由 1 推出 2。** 若 $\Gamma$ 没有顶点，由 $I$ 非空取任一对象 $k$ 即可。否则顶点有限，反复使用滤过性的第二条，得到对象 $k$ 和一族态射 $p_s:i_s\to k$。

将边排成 $a_1,\ldots,a_m$ 逐条处理。设处理 $a:s\to t$ 时已有态射族 $(p_s)$。态射 $p_s$ 与 $p_th_a$ 都从 $i_s$ 到 $k$，由滤过性的第三条，存在 $w:k\to k'$ 使 $wp_s=wp_th_a$。把 $k$ 换成 $k'$，把每个 $p_r$ 换成 $wp_r$，这条边的等式便成立。先前各边的等式在左侧复合 $w$ 后仍成立。处理完 $m$ 条边，就得到所求的 $k$ 与 $(p_s)$。

**由 2 推出 3。** 给定函子 $D:K\to I$，取 $\Gamma$ 的顶点为 $K$ 的对象，边为 $K$ 的态射，令 $i_s=D(s)$、$h_a=D(a)$。第二条中的等式 $p_tD(a)=p_s$ 正是余锥条件。

> 续见 proofs/imp.filtered-finite-cocones.2.md

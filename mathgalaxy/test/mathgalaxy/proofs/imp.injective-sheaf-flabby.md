# 内射层是天际线层之积的直和因子
`imp.injective-sheaf-flabby` · 推出 · strong 边 · 根 `../`

`thm.pushforward-enough-injectives` 足够多内射层 + `def.flabby-sheaf` 松弛层 + `prop.injective-criterion` 内射对象的判据 → `prop.injective-sheaf-flabby` 内射层松弛

由 `thm.pushforward-enough-injectives` 取单射 $j:I\hookrightarrow P=\prod_x i_{x,*}J_x$。由内射性，把恒等映射沿 $j$ 延拓成 $r:P\to I$，使 $rj=1_I$。给定 $s\in I(V)$，把 $j(s)$ 在 $U\setminus V$ 的各点补零即得 $P(U)$ 中的延拓，作用 $r$ 后得到 $s$ 在 $U$ 上的延拓。

# 先取共同目标，再逐条边后合成
`imp.filtered-finite-cocones` · 推出 · strong 边 · 根 `../`

`def.filtered-category` 滤过范畴 + `def.cofiltered-category` 余滤过范畴 + `def.cone` 锥 → `prop.filtered-finite-cocones` 滤过性的有限余锥判据

**由 3 推出 1。** 取 $K$ 为空范畴，余锥的顶点说明 $I$ 非空。取 $K$ 为两个对象的离散范畴，余锥给出任意两个对象的共同目标。取 $K$ 为恰有两个对象和一对平行非恒等态射 $s\rightrightarrows t$ 的范畴，把这对态射送到 $u,v:i\rightrightarrows j$。余锥满足 $p_tu=p_s=p_tv$，故可取 $w=p_t$。

**对偶情形。** 按定义，小范畴 $I$ 余滤过是指 $I^{\mathrm{op}}$ 滤过。把 $\Gamma$ 的各边反向，并在 $I^{\mathrm{op}}$ 中应用第一条与第二条的等价性，再把箭头写回 $I$，$p_s$ 就成为 $q_s:k\to i_s$，等式成为 $h_aq_s=q_t$。∎

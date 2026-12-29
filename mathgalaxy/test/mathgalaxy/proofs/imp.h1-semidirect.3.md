# 同态截面由交叉同态参数化
`imp.h1-semidirect` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.crossed-homomorphism` 交叉同态 + `prop.semidirect-construction` 半直积的群结构与内分解 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.torsor` 群挠集 → `thm.h1-semidirect` 一维上同调与分裂扩张

**3.** 由 $i(A)$ 交换，把 $s$ 改为共轭截面时，扭转后的截面也只差同一个共轭。上一步又说明把 $d$ 加上主交叉同态不改变所得的类。因为 $(s_d)_{c}=s_{d+c}$ 且 $s_0=s$，这定义了右作用。以任意截面为起点，第 1、2 步保证到每个目标类都恰有一个上同调类，故这确实是挠集。

由 `prop.semidirect-construction`，映射 $(a,g)\mapsto i(a)s(g)$ 因上述共轭公式保持半直积乘法，且每个 $e\in E$ 唯一写成 $i(a)s(\pi(e))$，故给出 $A\rtimes_\varphi G\cong E$。它把规范截面送到 $s$，因此两者代表对应的零类。$\blacksquare$

# 展开二次微分并用常值上链归一化
`imp.cocycle-2-quotient` · 推出 · strong 边 · 根 `../`

`def.cocycle-2` 二维上圈与上边界 + `prop.group-cohom-compute` 用标准消解计算群上同调 + `def.cohomology` 同调 → `prop.cocycle-2-quotient` 二次上圈的商与归一化

由 `prop.group-cohom-compute`，二次微分为
$$(\delta c)(g,h,k)=g c(h,k)-c(gh,k)+c(g,hk)-c(g,h),$$
一次微分为 $(\delta u)(g,h)=g u(h)-u(gh)+u(g)$。由定义，$Z^2=\ker\delta^2$，$B^2=\operatorname{im}\delta^1$；因 $\delta^2\delta^1=0$，两者构成所述子模，取商即二次上同调。

任给二次上圈 $c$，置 $d=c(1,1)$。将 $(1,1,g)$ 和 $(g,1,1)$ 代入上圈条件，得到 $c(1,g)=d$ 及 $c(g,1)=gd$。取常值上链 $u(g)=-d$，则 $(\delta u)(g,h)=-gd$，所以 $c+\delta u$ 在任一变量为单位元时均为零。若两个归一化代表之差为 $\delta u$，代入 $(1,1)$ 得 $u(1)=0$；反之此条件使 $\delta u$ 归一化。

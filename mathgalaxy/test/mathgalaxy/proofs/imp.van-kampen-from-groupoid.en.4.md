# imp.van-kampen-from-groupoid · implication (derived) · draft translation

For $Y\in\{W,U,V,X\}$ and a path in $Y$ from $x$ to $y$, denoted $\sigma$, put
$$\rho_Y([\sigma])=[c_x*\sigma*\overline{c_y}]\in\pi_1(Y,x_0).$$
By `lem.path-product`, this is well defined. For a path from $y$ to $z$, denoted $\tau$, the intermediate $\overline{c_y}*c_y$ cancels, so $\rho_Y([\sigma*\tau])=\rho_Y([\sigma])\rho_Y([\tau])$. Thus $\rho_Y:\Pi_1(Y)\to\mathbf B\pi_1(Y,x_0)$ is a functor. Since $c_{x_0}$ is constant, $\rho_Y$ is the identity on classes of loops based at $x_0$. Each space uses the same family $c_x$, so $\rho_Y$ is compatible with inclusions, for example $u_*\circ\rho_U=\rho_X\circ\Pi_1(u)$ and 

> continued in proofs/imp.van-kampen-from-groupoid.en.5.md

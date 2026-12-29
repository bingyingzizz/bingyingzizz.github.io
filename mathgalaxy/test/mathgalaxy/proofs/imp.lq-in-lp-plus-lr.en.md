# imp.lq-in-lp-plus-lr · implication · reviewed translation

def.lp-norm + def.essential-sup + prop.nonnegative-integral-order ⇒ prop.lq-in-lp-plus-lr

Truncating according to the magnitude of the function

Given $f \in L^q$, split it according to size by setting

$$E := \{\, x : |f(x)| > 1 \,\}, \qquad g := f \chi_E, \qquad h := f \chi_{E^c}$$

For finite upper exponent we have

$$|g|^p = |f|^p \chi_E \le |f|^q \chi_E, \qquad |h|^r = |f|^r \chi_{E^c} \le |f|^q \chi_{E^c}$$

The second estimate uses $|f| \le 1$ on $E^c$. Thus $g \in L^p$ and $h \in L^r$. When $r = \infty$ the first estimate still applies and $\|h\|_\infty \le 1$ is immediate. ∎

[Chinese original](./imp.lq-in-lp-plus-lr.md)

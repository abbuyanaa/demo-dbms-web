const focusInSelect = (e) => {
  try {
    const target = e && (e.target || e.event?.target);
    if (target && target.select) target.select();
  } catch (error) {
    console.error(error);
  }
};

export default focusInSelect;

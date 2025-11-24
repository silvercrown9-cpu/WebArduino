using UnityEngine;

namespace Visual2D.Examples
{
    /// <summary>
    /// Example script showing how to use the Visual 2D Designer plugin
    /// </summary>
    public class ExampleUsage : MonoBehaviour
    {
        [Header("Example Settings")]
        public float movementSpeed = 5f;
        public bool useDesignerElements = true;
        
        private void Start()
        {
            // Initialize the Visual2D Manager if it doesn't exist
            if (Visual2DManager.Instance == null)
            {
                GameObject managerGO = new GameObject("Visual2DManager");
                managerGO.AddComponent<Visual2DManager>();
            }
            
            // Example: Register this object if using designer elements
            if (useDesignerElements)
            {
                Visual2DElement element = GetComponent<Visual2DElement>();
                if (element == null)
                {
                    element = gameObject.AddComponent<Visual2DElement>();
                }
                
                if (Visual2DManager.Instance != null)
                {
                    Visual2DManager.Instance.RegisterElement(element);
                }
            }
        }
        
        private void Update()
        {
            // Example: Simple movement
            if (Input.GetKey(KeyCode.RightArrow))
            {
                transform.position += Vector3.right * movementSpeed * Time.deltaTime;
            }
            
            if (Input.GetKey(KeyCode.LeftArrow))
            {
                transform.position += Vector3.left * movementSpeed * Time.deltaTime;
            }
            
            if (Input.GetKey(KeyCode.UpArrow))
            {
                transform.position += Vector3.up * movementSpeed * Time.deltaTime;
            }
            
            if (Input.GetKey(KeyCode.DownArrow))
            {
                transform.position += Vector3.down * movementSpeed * Time.deltaTime;
            }
        }
        
        private void OnValidate()
        {
            movementSpeed = Mathf.Max(0f, movementSpeed);
        }
    }
}